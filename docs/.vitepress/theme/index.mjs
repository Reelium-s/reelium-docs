import DefaultTheme from 'vitepress/theme-without-fonts';
import Landing from './Landing.vue';
import Shot from './Shot.vue';
import Downloads from './Downloads.vue';
import Journey from './Journey.vue';
import CliDownload from './CliDownload.vue';
import CliStatus from './CliStatus.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Landing', Landing);
    app.component('Shot', Shot);
    app.component('Downloads', Downloads);
    app.component('Journey', Journey);
    app.component('CliDownload', CliDownload);
    app.component('CliStatus', CliStatus);
  }
};
