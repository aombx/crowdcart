var SUPABASE_URL = 'https://phxsnfmjzzrgsstzhheu.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBoeHNuZm1qenpyZ3NzdHpoaGV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3OTc3NTksImV4cCI6MjA5MTM3Mzc1OX0.84UcKVCrfNlgBQ0RIIWbrFIpfqolS88zP1gpALs88W8';

var supabaseClient;
try {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} catch (e) {
  console.error('Failed to init Supabase client:', e);
}

function getSession() {
  return supabaseClient.auth.getSession().then(function (res) {
    return res.data.session;
  });
}

function signUp(email, password, profile) {
  return supabaseClient.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        first_name: profile.firstName,
        last_name: profile.lastName,
        pickup_location: profile.pickupLocation,
        nationality: profile.nationality
      }
    }
  }).then(function (res) {
    if (res.error) throw res.error;
    return res.data;
  });
}

function signIn(email, password) {
  return supabaseClient.auth.signInWithPassword({
    email: email,
    password: password
  }).then(function (res) {
    if (res.error) throw res.error;
    return res.data;
  });
}

function signOut() {
  return supabaseClient.auth.signOut().then(function (res) {
    if (res.error) throw res.error;
  });
}

function getProfile() {
  return getSession().then(function (session) {
    if (!session) return null;
    return supabaseClient
      .from('profiles')
      .select('first_name, last_name, pickup_location, nationality')
      .eq('user_id', session.user.id)
      .maybeSingle()
      .then(function (res) {
        if (res.error) throw res.error;
        return res.data;
      });
  });
}

function updateProfile(fields) {
  return getSession().then(function (session) {
    if (!session) throw new Error('Not logged in');
    var payload = {
      first_name: fields.firstName,
      last_name: fields.lastName,
      pickup_location: fields.pickupLocation,
      nationality: fields.nationality
    };
    return supabaseClient
      .from('profiles')
      .update(payload)
      .eq('user_id', session.user.id)
      .select()
      .then(function (res) {
        if (res.error) throw res.error;
        var rows = res.data || [];
        if (rows.length > 0) return rows[0];
        return supabaseClient
          .from('profiles')
          .insert(Object.assign({ user_id: session.user.id }, payload))
          .select()
          .single()
          .then(function (ins) {
            if (ins.error) throw ins.error;
            return ins.data;
          });
      });
  });
}

function fetchContributorBadges(groupBuyIds) {
  if (!groupBuyIds || groupBuyIds.length === 0) {
    return Promise.resolve({});
  }
  return supabaseClient
    .rpc('group_buy_contributor_badges', { p_ids: groupBuyIds })
    .then(function (res) {
      if (res.error) throw res.error;
      var map = {};
      (res.data || []).forEach(function (row) {
        var gid = row.group_buy_id != null ? String(row.group_buy_id) : '';
        if (!gid) return;
        map[gid] = {
          total: row.contributor_total,
          initials: row.initials || []
        };
      });
      return map;
    });
}

function fetchGroupBuys(country) {
  var query = supabaseClient
    .from('group_buys')
    .select('*')
    .eq('status', 'active')
    .order('deadline', { ascending: true });

  if (country) {
    query = query.eq('country', country);
  }

  return query.then(function (res) {
    if (res.error) throw res.error;
    return res.data || [];
  });
}

function fetchGroupBuy(id) {
  return supabaseClient
    .from('group_buys')
    .select('*')
    .eq('id', id)
    .single()
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data;
    });
}

function fetchProducts(groupBuyId) {
  return supabaseClient
    .from('products')
    .select('*')
    .eq('group_buy_id', groupBuyId)
    .order('name')
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data || [];
    });
}

function placeOrder(groupBuyId, cartItems) {
  return getSession().then(function (session) {
    if (!session) throw new Error('Not logged in');

    var subtotal = cartItems.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);
    var shipping = cartItems.length > 0
      ? (typeof window.CROWDCART_POSTNL_SHIPPING_EUR === 'number' ? window.CROWDCART_POSTNL_SHIPPING_EUR : 6.75)
      : 0;
    var totalAmount = subtotal + shipping;

    return supabaseClient
      .from('orders')
      .insert({
        user_id: session.user.id,
        group_buy_id: groupBuyId,
        total_amount: totalAmount
      })
      .select()
      .single()
      .then(function (res) {
        if (res.error) throw res.error;
        var order = res.data;

        var items = cartItems.map(function (item) {
          return {
            order_id: order.id,
            product_id: item.id,
            quantity: item.quantity,
            unit_price: item.price
          };
        });

        return supabaseClient
          .from('order_items')
          .insert(items)
          .then(function (res2) {
            if (res2.error) throw res2.error;
            return order;
          });
      });
  });
}

function fetchUserOrders() {
  return getSession().then(function (session) {
    if (!session) return [];
    return supabaseClient
      .from('orders')
      .select('*, group_buys(title, country, status)')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
      .then(function (res) {
        if (res.error) throw res.error;
        return res.data || [];
      });
  });
}

function fetchUserOrdersDetailed() {
  return getSession().then(function (session) {
    if (!session) return [];
    return supabaseClient
      .from('orders')
      .select(
        'id, created_at, total_amount, status, group_buy_id, ' +
        'group_buys ( id, title, country, description, status, threshold_amount, current_amount, deadline, pickup_location ), ' +
        'order_items ( quantity, unit_price, product_id, products ( name ) )'
      )
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
      .then(function (res) {
        if (res.error) throw res.error;
        return res.data || [];
      });
  });
}

function fetchBlogPosts() {
  return supabaseClient
    .from('blog_posts')
    .select('id, title, subtitle, slug, header_image_url, published_at, read_time')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data || [];
    });
}

function fetchBlogPost(slug) {
  return supabaseClient
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data;
    });
}

function fetchHeroCarouselSlides() {
  if (!supabaseClient) {
    return Promise.resolve([]);
  }
  return supabaseClient
    .from('hero_carousel_slides')
    .select('id, title, subtitle, image_url, button_label, button_url, sort_order, created_at')
    .eq('active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data || [];
    });
}

function fetchHeroStaticSettings() {
  if (!supabaseClient) {
    return Promise.resolve(null);
  }
  return supabaseClient
    .from('hero_static_settings')
    .select('background_image_url')
    .eq('id', 1)
    .maybeSingle()
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data;
    });
}

function fetchBrandingSettings() {
  if (!supabaseClient) {
    return Promise.resolve(null);
  }
  return supabaseClient
    .from('branding_settings')
    .select('logo_url')
    .eq('id', 1)
    .maybeSingle()
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data;
    });
}

function insertContactSubmission(payload) {
  if (!supabaseClient) {
    return Promise.reject(new Error('Supabase client unavailable'));
  }
  return supabaseClient
    .from('contact_submissions')
    .insert({
      from_name: payload.from_name,
      from_email: payload.from_email,
      reason: payload.reason,
      reason_label: payload.reason_label || null,
      subject_line: payload.subject_line || null,
      message: payload.message
    })
    .then(function (res) {
      if (res.error) throw res.error;
      return res.data;
    });
}

function subscribeGroupBuys(callback) {
  return supabaseClient
    .channel('group_buys_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'group_buys' }, callback)
    .subscribe();
}

function subscribeGroupBuy(id, callback) {
  return supabaseClient
    .channel('group_buy_' + id)
    .on('postgres_changes', {
      event: 'UPDATE',
      schema: 'public',
      table: 'group_buys',
      filter: 'id=eq.' + id
    }, callback)
    .subscribe();
}
