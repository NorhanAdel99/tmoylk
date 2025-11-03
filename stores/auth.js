import { defineStore } from "pinia";
import toast from "../composables/toastMsg.js";

// Axios
const axios = useApi();

// success response
const { response } = responseApi();
// device id confige
const apiKey =
  "BGCuf3XUktBJ13LiBorFaQEsHFhFa-ahtS_-MxFEYu4jB4p_F4gICVHc9DwOZr_BnrYzexlRQ-fFnjSW2Y9HH6M";
const firebaseConfig = {
  apiKey: "AIzaSyA3oiQ4-Bu1v2jR663DM-AMNEMWrDK0xx4",
  authDomain: "calla-ea319.firebaseapp.com",
  projectId: "calla-ea319",
  storageBucket: "calla-ea319.appspot.com",
  messagingSenderId: "698865801900",
  appId: "1:698865801900:web:c96a946d1a8a96d9179d09",
  measurementId: "G-ZPDXNRJ5S9"
};

export const useAuthStore = defineStore("auth", {
  state: () => ({
    toast: toast(),
    authUser: null,
    token: null,
    isLoggedIn: false,
    newPhone: null,
    notificationToken: null,
    notStutus: false,
    device_id: null,
    isNavigatingToLogin: false,
    count: "",
  }),
  getters: {
    user: (state) => state.authUser,
    isAuthenticated: (state) => state.isLoggedIn,
    isCount: (state) => state.count ,

  },
  actions: {
    // generate device id
    async createFcmToken(initializeApp, getMessaging, getToken) {
      initializeApp(firebaseConfig);
      const messaging = getMessaging();
      const currentToken = getToken(messaging, { PublicVapidKey: apiKey });
      if (currentToken) {
        this.device_id = currentToken;
      } else {
        console.log(
          "No registration token available. Request permission to generate one."
        );
      }
    },
    // Sign In
    async handellogin(formData) {
      // formData.append("device_id", this.device_id);
      localStorage.getItem("type")
      const type = localStorage.getItem("type")
      const res = await axios.post(`${type}/sign-in?count_notifications`, formData);
      let status = res.data.key
      let msg = res.data.msg
      let data = res.data.data
      if (status == 'success') {
        this.authUser = data;
        // this.token = data.token;
        localStorage.setItem("token", data.token);
        this.toast.successToast(msg);
        setTimeout(() => {
          useRouter().push('/auth/login/otp');
        }, 1000)

      } else if (status == 'needActive') {
        this.authUser = data;
        // return { status: "needActive", msg: msg, data: data };
        this.toast.successToast(msg);
        setTimeout(() => {
          useRouter().push('/auth/otp');
        }, 1000)

      } else {
        // return { status: "error", msg: msg };
        this.toast.errorToast(msg);

      }
    },
    setUser(user) {
      this.authUser = user;
      this.token = this.authUser.token;
    },
    // otp 
    async otp({ code, login }) {
const type = localStorage.getItem("type")
      axios
        .post(`/${type}/activate?_method=patch`, { code, phone: this.authUser.phone, country_code: this.authUser.country_code, device_id: '11111111111', device_type: "ios" })
        .then((res) => {
          let msg = res.data.msg
          if (res.data.key === "success") {
            this.isLoggedIn = true;
            this.token = res.data.data.token;

            this.toast.successToast(msg);
            useRouter().push('/');
            if (login === "login") {

              useRouter().push('/auth/login/acc_type_login');
            } else if (login === "register") {


              useRouter().push('/');
            }
          } else {
            this.toast.errorToast(msg);
          }
        })
        .catch((error) => {
          this.toast.errorToast(error);
        });
    },
    // Sign Up
    async profileInfoHandler(formData) {
      // formData.append("device_id", this.device_id);
      const config = {
        headers: { Authorization: `Bearer ${this.token}` }
      }
      const res = await axios.post("complete-info", formData, config);
      let status = res.data.key
      let msg = res.data.msg
      let data = res.data.data
      if (status == "success") {
        this.authUser = data;
        this.token = data.token;
        this.isLoggedIn = true;
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // Verification Code
    async handelVerification(formData) {
      formData.append("device_id", this.device_id);
      const res = await axios.post("activate?_method=patch", formData);
      let status = res.data.key
      let msg = res.data.msg
      let data = res.data.data
      if (status == "success") {

        this.authUser = data;
        this.token = data.token;
        this.isLoggedIn = true;
        this.notStutus = data.is_notify;
        return { status: "success", msg: msg, data: data };

      } else if (status == "needCompleteInfo") {

        this.authUser = data;
        this.token = data.token;
        localStorage.setItem("token", data.token);
        return { status: "needCompleteInfo", msg: msg, data: data };

      }
      else {
        return { status: "error", msg: msg };
      }
    },

    // Logout
    async handelLogout() {
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };
      const res = await axios.delete(`sign-out?device_id=11111111111`, {
        headers: { Authorization: `Bearer ${this.token}` },
      });
      let status = res.data.key
      let msg = res.data.msg
      if (status == "success" || status == "blocked" || status == "unauthenticated") {
        console.log(this.token)
        this.token = null;
        this.authUser = null;
        this.isLoggedIn = false;
        this.notStutus = false;
        this.toast.successToast(msg);
        navigateTo("/");
      } else {
        this.toast.successToast(msg);

      }
    },

    // delete account
    async deleteAccountHandler() {
      // formData.append("device_id", this.device_id);
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };

      const res = await axios.post("delete-account", { device_id: '11111111111' }, config);
      let status = res.data.key
      let msg = res.data.msg
      if (status == "success" || status == "blocked" || status == "unauthenticated") {
        this.token = null;
        this.isLoggedIn = false;
        this.authUser = null;
        navigateTo("/");
        // return { status: "success", msg: msg };
        return this.toast.successToast(msg);

      } else {
        // return { status: "error", msg: msg };
        return this.toast.errorToast(msg);

      }
    },
    // New Phone
    async updatePhone(formData, newPhone) {
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };

      const resData = await axios.post(
        "change-phone-send-code",
        formData,
        config
      );
      if (response(resData) == "success") {
        this.newPhone = newPhone;
        navigateTo("/profile/codePhone");
        //  { status: "success", msg: resData.data.msg };
        return this.toast.successToast(resData.data.msg);

      } else {
        // return { status: "error", msg: resData.data.msg };
        return this.toast.errorToast(resData.data.msg);

      }
    },
    // stored device id
    async storeDeviceId(deviceId) {
      this.device_id = deviceId;
    },
    setIsNavigatingToLogin(value) {
      this.isNavigatingToLogin = value;
    },
    async GetCount() {
      try {
        await axios.get("/count-notifications", {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        }).then((res) => {
          this.count =  res.data?.data?.count || 0;
          // res.data.data.count 
          // console.log(this.count);
        })
      }
      catch (error) {
        console.error(error);
      }
    },
  
  },
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
