import { defineStore } from 'pinia';

export const useFormStore = defineStore('form', {
    state: () => ({
        name: '',
        phone: '',
        selectedCountry: {},
        email: '', 
        image: '',
        identity_image: '',
        identity_id: '',
        // selectedImages: [],
        images: [],
        Previous_experiences: '',
        // Add other fields like city, identity_id, etc.
    }),
    actions: {
        setFormData(formData) {
            this.$patch(formData);
        }
    }
    // ,
    // persist: {
    //     storage: persistedState.cookiesWithOptions({
    //       sameSite: "strict",
    //     }),
    //   },
});
