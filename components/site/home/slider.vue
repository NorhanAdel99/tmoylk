<template>
  <!-- <div v-if="loading" class="py-200" >
    <div class="container">
      <Skeleton
        height="2rem"
        class="mb-3 w-50"
        v-for="i in 3"
        :key="i"
      ></Skeleton>
      <div class="d-flex gap-2 w-50">
        <Skeleton height="4rem" class="mb-3 w-50"></Skeleton>
        <Skeleton height="4rem" class="mb-3 w-50"></Skeleton>
      </div>
    </div>
  </div> -->
  <div class="position-relative" v-if="loading">
    <Skeleton
      width="100%"
      class="slider-img rounded-0"
    ></Skeleton>

    <img
      loading="lazy"
      src="@/assets/images/logo.webp"
      alt="image"
      class="login_logo sm position"
    />
  </div>
  <div
    id="carouselExampleIndicators"
    class="carousel slide"
    data-bs-ride="carousel"
    v-else
  >
    <div class="carousel-indicators">
      <button
        v-for="(item, index) in data"
        :key="item.id"
        type="button"
        :data-bs-target="'#carouselExampleIndicators'"
        :data-bs-slide-to="index"
        :class="{ active: index === 0 }"
        :aria-current="index === 0 ? 'true' : 'false'"
        :aria-label="'Slide ' + (index + 1)"
      ></button>
    </div>
    <div class="carousel-inner">
      <div
        :class="[{ active: index === 0 }, 'carousel-item']"
        class="carousel-item"
        v-for="(element, index) in data"
        :key="element.id"
      >
        <img
          :src="element.image"
          class="d-block w-100"
          :alt="element.title"
          :title="element.title"
        />
        <div class="content">
          <div class="container">
            <div class="d-flex justify-end">
              <div class="w-50">
                <h3 class="text-light font-bold mb-3">{{ element.title }}</h3>
                <p class="carousel_text mb-3 one_line">
                  {{ element.description }}
                </p>
                <div class="contain_btn">
                  <shared-ui-btn
                    link
                    v-if="
                      element.button_activate !== 0 &&
                      element.button_title === ''
                    "
                    :to="element.url"
                    class="btn main_btn white_btn m-end-5 font-bold"
                  >
                    {{ $t("start_now") }}
                  </shared-ui-btn>

                  <shared-ui-btn
                    link
                    v-if="
                      element.button_activate !== 0 &&
                      element.button_title !== ''
                    "
                    :to="element.url"
                    class="btn main_btn white_btn m-end-5 font-bold"
                  >
                    {{ element.button_title }}
                  </shared-ui-btn>

                  <shared-ui-btn
                    link
                    to="/contact_us"
                    class="btn main_btn font-bold"
                    >{{ $t("call_us") }}</shared-ui-btn
                  >
                  <shared-ui-btn
                    @click="toggle_terme"
                    :to="element.url"
                    class="btn main_btn second_btn m-end-5 font-bold"
                  >
                    {{ $t("financing_terms") }}
                  </shared-ui-btn>

                  <p
                    v-if="!loading && terms_data"
                    :class="
                      terms
                        ? ' terms   animate__fadeInUp animate__animated  active '
                        : 'terms   animate__fadeOutDown animate__animated'
                    "
                    v-html="terms_data"
                  ></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <button
      class="carousel-control-prev"
      type="button"
      data-bs-target="#carouselExampleIndicators"
      data-bs-slide="prev"
    >
      <span class="carousel-control-prev-icon" aria-hidden="true">
        <img
          src="@/assets/images/Arrow-left.webp"
          alt="arrow"
          title="arrow"
          class="d-block arrow"
        />
      </span>
    </button>
    <button
      class="carousel-control-next"
      type="button"
      data-bs-target="#carouselExampleIndicators"
      data-bs-slide="next"
    >
      <span class="carousel-control-next-icon" aria-hidden="true">
        <img
          src="@/assets/images/Arrow Right.webp"
          title="arrow_right"
          class="d-block arrow"
          alt="arrow"
        />
      </span>
    </button>
  </div>
</template>
<script setup>
/*************** DATA **************** */
const data = ref([]);
const axios = useApi();
const images = ref([]);
const loading = ref(true);
const auth = ref(false);
const toast = useToast();
const type = ref("");
const { t } = useI18n();
const terms = ref(false);
const terms_data = ref("");
const { home } = useGlobalStore();
const loggedIn = computed(() => {
  if (process.client) {
    return useAuthStore().isLoggedIn;
  }
  return false;
});
/*************** Methods **************** */
const toggle_terme = () => {
  terms.value = !terms.value;
};
const get_terms = () => {
  axios
    .get("investment-privacy")
    .then((res) => {
      terms_data.value = res.data.data;
    })
    .catch((error) => {
      console.log(error);
    })
    .finally(() => {
      loading.value = false;
    });
};

/*************** Props **************** */
/*************** Mounted **************** */
onMounted(() => {
  auth.value = useAuthStore().isLoggedIn;
  const store = useGlobalStore();
  store.getHome();
  get_terms();
  type.value = localStorage.getItem("type");
});
watch(
  () => useGlobalStore().home,
  (newValue) => {
    if (newValue) {
      data.value = useGlobalStore().home.sliders;
      loading.value = false;
    }
  }
);
</script>

<style lang="scss">
.carousel-control-prev,
.carousel-control-next {
  opacity: unset !important;
  z-index: 10 !important;
  width: fit-content !important;
}

.carousel-control-next-icon,
.carousel-control-prev-icon {
  background-image: unset !important;
}

.carousel-control-prev {
  right: 50px;

  @media (max-width: 768px) {
    right: 10px;
  }

  // html[lang="en"] & {
  //     right: unset;
  //     left: 50px;
  // }
}

.carousel-control-next {
  left: 50px;

  @media (max-width: 768px) {
    left: 10px;
  }
}

.visually-hidden {
  width: 50px !important;
  height: 50px !important;
  position: unset !important;
}

.carousel-item {
  width: 100%;
  height: calc(100vh - 108px);
  min-height: 800px;
  z-index: 2;

  .content {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
    direction: rtl;
    padding: 0 150px;

    @media (max-width: 768px) {
      padding: 0 50px;
    }
  }

  // padding: 0 200px;
  &::after {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: linear-gradient(
      to right,
      #003282 10%,
      #004f9f,
      #006cba,
      #008ad3,
      #00a8eb
    );
    content: "";
    opacity: 0.9;
    z-index: -1;
  }

  img {
    width: 100% !important;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: -2;
  }
}

.carousel-control-prev-icon {
  background-image: unset !important;
}

#carouselExampleIndicators {
  direction: ltr;
}

.arrow {
  width: 50px;
  height: 50px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 30px;
    height: 30px;
  }
}

.carousel_text {
  line-height: 2;
  color: white;
  font-size: 15px;

  @media (max-width: 768px) {
    font-size: inherit !important;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    /* Limits the text to 3 lines */
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

.py-200 {
  padding: 200px 0;

  @media (max-width: 768px) {
    padding: 100px 0;
  }
}

.w-50 {
  @media (max-width: 768px) {
    width: 100% !important;
  }
}

.carousel-indicators {
  z-index: 5;
}

.carousel-indicators [data-bs-target] {
  border-radius: 50%;
  width: 10px;
  height: 10px;

  &.active {
    background-color: #0b0156;
  }
}

html[lang="en"] .justify-end {
  justify-content: flex-end;
}
.contain_btn {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  @media (max-width: 768px) {
    justify-content: center;
  }
}
.terms,
.one_line {
  transition: all 0.3s ease-in-out;
  display: -webkit-box;
  // -webkit-box-orient: vertical;
  -webkit-line-clamp: 5; /* Limits the text to 3 line */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: wrap;
  width: 100%;
}
.one_line {
  -webkit-line-clamp: 1; /* Limits the text to 1 line */
}
.terms {
  visibility: hidden;

  &.active {
    display: -webkit-box;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    gap: 10px;
  }
  visibility: visible;
}
.login_logo {
  max-width: 240px;

  &.sm {
    max-width: 170px;
  }

  &.position {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
  }

}
.slider-img {
  height: calc(100vh - 108px);
  min-height: 800px;
  // background-color: white;
  @media (max-width: 420px) {
    height: calc(100vh - 81px);
  }
}
</style>
