import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/geist-mono';
import './style.css';
import Layout from './Layout.vue';
import FrontPage from './FrontPage.vue';

export default {
    Layout,
    enhanceApp({ app }) {
        app.component('FrontPage', FrontPage);
    },
};
