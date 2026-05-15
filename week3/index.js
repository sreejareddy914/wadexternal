// ── User store (persists across pages via sessionStorage) ──
function getUsers() {
    return JSON.parse(sessionStorage.getItem('csUsers') || '[]');
  }
  function saveUsers(users) {
    sessionStorage.setItem('csUsers', JSON.stringify(users));
  }
  
  // ── Helper: show/hide Bootstrap validation state ──
  function setError(inputId, errId, msg) {
    var input = document.getElementById(inputId);
    var err   = document.getElementById(errId);
    if (!input || !err) return;
    if (msg) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      err.textContent = msg;
    } else {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      err.textContent = '';
    }
  }
  
  function getVal(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }
  
  // ── Tab switch ──
  function switchTab(t) {
    document.getElementById('form-login').style.display    = t === 'login'    ? 'block' : 'none';
    document.getElementById('form-register').style.display = t === 'register' ? 'block' : 'none';
    document.getElementById('tab-login').classList.toggle('active',    t === 'login');
    document.getElementById('tab-register').classList.toggle('active', t === 'register');
    // clear all validation states on switch
    document.querySelectorAll('.form-control').forEach(function(el) {
      el.classList.remove('is-valid', 'is-invalid');
    });
    document.querySelectorAll('.invalid-feedback').forEach(function(el) {
      el.textContent = '';
    });
  }
  
  // ── LOGIN ──
  function doLogin() {
    var email = getVal('loginEmail');
    var pass  = getVal('loginPass');
    var ok    = true;
  
    if (!email) {
      setError('loginEmail', 'loginEmailErr', 'Email is required.'); ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('loginEmail', 'loginEmailErr', 'Enter a valid email address.'); ok = false;
    } else {
      setError('loginEmail', 'loginEmailErr', '');
    }
  
    if (!pass) {
      setError('loginPass', 'loginPassErr', 'Password is required.'); ok = false;
    } else if (pass.length < 6) {
      setError('loginPass', 'loginPassErr', 'Password must be at least 6 characters.'); ok = false;
    } else {
      setError('loginPass', 'loginPassErr', '');
    }
  
    if (!ok) return;
  
    // Check credentials against registered users
    var users = getUsers();
    var user  = users.find(function(u) { return u.email === email && u.pass === pass; });
  
    if (!user) {
      setError('loginPass', 'loginPassErr', 'Email or password is incorrect.');
      return;
    }
  
    // Save logged-in user and go to main app
    sessionStorage.setItem('csUser', JSON.stringify({ name: user.name, email: user.email }));
    window.location.href = 'index.html';
  }
  
  // ── REGISTER ──
  function doRegister() {
    var name    = getVal('regName');
    var email   = getVal('regEmail');
    var pass    = document.getElementById('regPass').value;   // raw (no trim for passwords)
    var confirm = document.getElementById('regConfirm').value;
    var ok      = true;
  
    // Name
    if (!name) {
      setError('regName', 'regNameErr', 'Full name is required.'); ok = false;
    } else if (name.length < 2) {
      setError('regName', 'regNameErr', 'Name must be at least 2 characters.'); ok = false;
    } else {
      setError('regName', 'regNameErr', '');
    }
  
    // Email
    if (!email) {
      setError('regEmail', 'regEmailErr', 'Email is required.'); ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('regEmail', 'regEmailErr', 'Enter a valid email address.'); ok = false;
    } else {
      setError('regEmail', 'regEmailErr', '');
    }
  
    // Password
    if (!pass) {
      setError('regPass', 'regPassErr', 'Password is required.'); ok = false;
    } else if (pass.length < 6) {
      setError('regPass', 'regPassErr', 'Password must be at least 6 characters.'); ok = false;
    } else {
      setError('regPass', 'regPassErr', '');
    }
  
    // Confirm password
    if (!confirm) {
      setError('regConfirm', 'regConfirmErr', 'Please confirm your password.'); ok = false;
    } else if (confirm !== pass) {
      setError('regConfirm', 'regConfirmErr', 'Passwords do not match.'); ok = false;
    } else {
      setError('regConfirm', 'regConfirmErr', '');
    }
  
    if (!ok) return;
  
    // Check duplicate email
    var users = getUsers();
    if (users.find(function(u) { return u.email === email; })) {
      setError('regEmail', 'regEmailErr', 'This email is already registered.');
      return;
    }
  
    // Save new user
    users.push({ name: name, email: email, pass: pass });
    saveUsers(users);
  
    alert('Account created successfully! Please login.');
    switchTab('login');
  }