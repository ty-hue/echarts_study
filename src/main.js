import { createApp } from "vue";
import "./assets/css/common.less";
import "reset.css";
import App from "./App.vue";
import router from "./router";
import registerIcons from "./global/register-icons";

createApp(App).use(router).use(registerIcons).mount("#app");
