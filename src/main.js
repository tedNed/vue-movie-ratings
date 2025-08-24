import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App2.vue";
import '../style.css';


import HomePage from "./pages/HomePage.vue";
import MovieDetailPage from "./pages/MovieDetailPage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/:id", component: MovieDetailPage, props: true }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

createApp(App).use(router).mount("#app");
