<template>
  <div class="login">
    <el-form
      ref="loginForm"
      :model="loginForm"
      :rules="loginRules"
      class="login-form"
    >
      <el-tabs
        v-if="isMerchant"
        v-model="loginType"
        type="border-card"
        style="width:100%;border-radius: 6px;"
      >
        <el-tab-pane label="用户登录" name="user"></el-tab-pane>
        <el-tab-pane label="后台管理员登录" name="admin"></el-tab-pane>
      </el-tabs>
      <div class="login-content">
        <h3 class="title">{{title}}</h3>
        <el-form-item v-show="false" prop="merchantAccount">
          <el-input
            v-model="loginForm.merchantAccount"
            type="text"
            auto-complete="off"
            placeholder="商户账号"
          >
            <svg-icon
              slot="prefix"
              icon-class="user"
              class="el-input__icon input-icon"
            />
          </el-input>
        </el-form-item>
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            type="text"
            auto-complete="off"
            placeholder="请输入用户登录名"
          >
            <svg-icon
              slot="prefix"
              icon-class="user"
              class="el-input__icon input-icon"
            />
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            auto-complete="off"
            placeholder="请输入您的登录密码"
            @keyup.enter.native="handleLogin"
          >
            <svg-icon
              slot="prefix"
              icon-class="password"
              class="el-input__icon input-icon"
            />
          </el-input>
        </el-form-item>
        <el-form-item prop="code" v-if="captchaEnabled">
          <el-input
            v-model="loginForm.code"
            auto-complete="off"
            placeholder="验证码"
            style="width: 67%"
            @keyup.enter.native="handleLogin"
          >
            <svg-icon
              slot="prefix"
              icon-class="validCode"
              class="el-input__icon input-icon"
            />
          </el-input>
          <div class="login-code">
            <img :src="codeUrl" @click="getCode" class="login-code-img" />
          </div>
        </el-form-item>
        <!-- <el-checkbox v-model="loginForm.rememberMe" style="margin:0px 0px 25px 0px;">记住密码</el-checkbox> -->
        <el-form-item style="width:100%;">
          <el-button
            :loading="loading"
            size="medium"
            type="primary"
            style="width:100%;"
            @click.native.prevent="handleLogin"
          >
            <span v-if="!loading">登 录</span>
            <span v-else>登 录 中...</span>
          </el-button>
          <!-- <el-button
            v-if="loginType == 'user'"
            type="text"
            size="medium"
            @click="gotoRegist"
            style="margin-left:.3em;margin-top:0.3em;"
            >立即注册</el-button
          >
          <el-button
            type="text"
            size="medium"
            @click="$router.push('/forgetPwd')"
            style="position: relative;right: 0.3em;float: right;"
            >忘记密码</el-button
          > -->

          <!-- <el-button v-if="isMerchant" type="text" size="mini" @click="$router.push('/login')" style="margin-left:calc(50% - 4.5em);">切换到平台账号登录</el-button> -->
          <!-- <el-button v-if="!isMerchant" type="text" size="mini" @click="$router.push('/merchant/login')" style="margin-left:calc(50% - 4.5em);">切换到商户账号登录</el-button> -->
        </el-form-item>
      </div>
    </el-form>
  </div>
</template>

<script>
import { getCodeImg } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from "@/utils/jsencrypt";
import defaultSettings from '@/settings'

export default {
  name: "Login",
  computed: {
    isMerchant() {
      return this.$route.path.indexOf("lwrs") > -1;
    },
    siteUrl() {
      return this.$route.params.siteUrl;
    }
  },
  data() {
    return {
      title: defaultSettings.title,
      loginType: "user",
      codeUrl: "",
      cookiePassword: "",
      loginForm: {
        merchantAccount: "",
        username: "",
        password: "",
        rememberMe: false,
        code: "",
        uuid: ""
      },
      loginRules: {
        username: [
          { required: true, trigger: "blur", message: "用户名不能为空" }
        ],
        password: [
          { required: true, trigger: "blur", message: "密码不能为空" }
        ],
        code: [{ required: true, trigger: "change", message: "验证码不能为空" }]
      },
      loading: false,
      redirect: undefined,
      captchaEnabled: false
    };
  },
  watch: {
    $route: {
      handler: function(route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true
    }
  },
  created() {
    this.getCode();
    this.getCookie();
    if (this.isMerchant) {
      this.loginForm.merchantAccount = this.$route.params.siteUrl;
    }
  },
  methods: {
    gotoRegist() {
      this.$router.push("/lwrs/student/" + this.siteUrl + "/regist");
    },
    getCode() {
      getCodeImg().then(res => {
        console.log(res.data);
        this.captchaEnabled = res.data.enabled;
        if (res.data.enabled) {
          this.codeUrl = "data:image/gif;base64," + res.data.img;
          this.loginForm.uuid = res.data.uuid;
        }
      });
    },
    getCookie() {
      const username = Cookies.get("username");
      const password = Cookies.get("password");
      const rememberMe = Cookies.get("rememberMe");
      this.loginForm = {
        username: username === undefined ? this.loginForm.username : username,
        password:
          password === undefined ? this.loginForm.password : decrypt(password),
        rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
      };
    },
    handleLogin() {
      if (this.isMerchant) {
        if (!this.loginForm.merchantAccount) {
          this.msgError("站点URL不能为空");
          return;
        }
      }
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true;
          if (this.loginForm.rememberMe) {
            Cookies.set("username", this.loginForm.username, { expires: 30 });
            Cookies.set("password", encrypt(this.loginForm.password), {
              expires: 30
            });
            Cookies.set("rememberMe", this.loginForm.rememberMe, {
              expires: 30
            });
          } else {
            Cookies.remove("username");
            Cookies.remove("password");
            Cookies.remove("rememberMe");
          }
          let loginFormJson = JSON.parse(JSON.stringify(this.loginForm));
          if (this.isMerchant) {
            if (this.loginType == "admin") {
              loginFormJson.loginType = "1";
            } else {
              loginFormJson.loginType = "2";
            }
          }
          this.$store
            .dispatch(this.isMerchant ? "merchLogin" : "Login", loginFormJson)
            .then(() => {
              if (this.isMerchant) {
                if (this.loginType == "admin") {
                  this.$router
                    .push({ path: this.redirect || "/" })
                    .catch(() => {});
                } else {
                  this.$router
                    .push({ path: this.redirect || "/student/index" })
                    .catch(() => {});
                }
              } else {
                this.$router
                  .push({ path: this.redirect || "/" })
                  .catch(() => {});
              }
            })
            .catch(() => {
              this.loading = false;
              this.getCode();
            });
        }
      });
    }
  }
};
</script>

<style rel="stylesheet/scss" lang="scss">
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-image: url("../assets/images/login-background.jpg");
  background-size: cover;
  .el-tabs__content {
    display: none;
  }
  .el-tabs--border-card > .el-tabs__header {
    border-radius: 6px;
  }
  .el-tabs__nav-wrap {
    border-radius: 6px;
  }
  .el-tabs--border-card {
    background: #ffffff;
    border: none;
    -webkit-box-shadow: none;
    box-shadow: none;
  }
  .el-tabs--border-card > .el-tabs__header .el-tabs__nav {
    width: 100%;
    text-align: center;
    font-size: 1em;
    // padding: 0.3em 0;
  }
  .el-tabs__item {
    padding: 0.5em 0px;
    height: 3.2em;
  }
  .el-tabs--border-card > .el-tabs__header .el-tabs__item {
    width: 50%;
    font-size: 1em;
  }
}
.title {
  margin: 0px auto 30px auto;
  text-align: center;
  color: #707070;
  font-size: 1.5em;
  font-weight: bold;
}

.login-form {
  border-radius: 6px;
  background: #ffffff;
  width: 450px;
  .login-content {
    padding: 25px 45px 5px 45px;
  }
  .el-input {
    height: 38px;
    input {
      height: 38px;
    }
  }
  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 2px;
  }
}
.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}
.login-code {
  width: 29%;
  height: 38px;
  float: right;
  img {
    cursor: pointer;
    vertical-align: middle;
  }
}
.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial;
  font-size: 12px;
  letter-spacing: 1px;
}
.login-code-img {
  height: 38px;
}
</style>
