<template>
  <div class="login-page">
    <div class="login-card">
      <h1>Giriş Yap</h1>
      <p>Hesabınıza giriş yapın</p>

      <form >
        <div class="form-group">
          <label>E-posta</label>
          <input
            type="email"
            placeholder="ornek@mail.com"
            required
          />
        </div>

        <div class="form-group">
          <label>Şifre</label>
          <input
            type="password"
            placeholder="********"
            required
          />
        </div>

        <div class="options">
          <label>
            <input v-model="rememberMe" type="checkbox" />
            Beni Hatırla
          </label>

          <a href="#">Şifremi Unuttum</a>
        </div>

        <button type="submit" class="login-btn">
          Giriş Yap
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
* {
  box-sizing: border-box;
}

.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0,0,0,.15);
}

h1 {
  text-align: center;
  margin-bottom: 10px;
  color: #333;
}

p {
  text-align: center;
  color: #777;
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #444;
}

input[type="email"],
input[type="password"] {
  width: 100%;
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 15px;
  transition: .2s;
}

input:focus {
  outline: none;
  border-color: #4f46e5;
}

.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  font-size: 14px;
}

.options label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-weight: normal;
}

.options a {
  color: #4f46e5;
  text-decoration: none;
}

.login-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: .2s;
}

.login-btn:hover {
  background: #4338ca;
}
</style>