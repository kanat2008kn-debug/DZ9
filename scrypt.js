 const app = Vue.createApp({
   
    data() {
        return {
            title: 'Привет, Vue.js!',
            count: 0,
            imageUrl: '',
            isOpen: false,
            newText: '',
            list: []
        };
    },
    methods: {
        increment: function() {
            this.count++;
        },
        add() {
            this.list.push(this.newText);
            this.newText = '';
        }
    }
});

app.mount('#app');