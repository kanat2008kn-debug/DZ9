 const app = Vue.createApp({
   
    data() {
        return {
            title: 'Привет, Vue.js!',
            count: 0,
            imageUrl: '',
        };
    },
    methods: {
        increment: function() {
            this.count++;
        }
    }    
});

app.mount('#app');