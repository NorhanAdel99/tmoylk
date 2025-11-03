import { defineStore } from "pinia";

// Axios
const axios = useApi();

export const useGlobalStore = defineStore("global", {
  id: 'global',
  state: () => ({
    socials: [],
    mac_address: null,
    providerName: '',
    location_id: null,
    needLogin: null,
    cartCount: null,
    cities: [],
    home:null,  
    terms:null,
    title:null,
    type:"user",
    route:""
  }),
  actions: {
    // update_location(location) { this.location_id = location },
 
     getCities(){
      axios
        .get("/cities")
        .then((res) => {
          console.log(res.data);
          if (res.data.key === "success") {
            this.cities = res.data.data;
            console.log(this.cities)
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    getHome(){
       this.type = localStorage.getItem('type') 
      axios
        .get(`user/home`)
        .then((res) => {
          console.log(res.data);
          if (res.data.key === "success") {
            this.home = res.data.data;
            
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
     get_terms  (){
      this.type = localStorage.getItem('type')

      axios.get(`user/terms`).then((res) => {
        if (res.data.key == "success") {
          this.terms = res.data.data.content
          this.title = res.data.data.title
        }
      })
    },
    set_route(route){
      this.route = route
    }
  },
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
