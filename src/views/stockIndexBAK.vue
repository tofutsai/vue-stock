<template>
  <div class="about">
    This Is StockIndex
    {{ demoObj.name }} | {{ txt }} | {{ t | xformat }} |
    {{ time | formatDateTime }}
    <p>Loading: {{ isLoading }}</p>
    <v-btn @click="Loaded(), addTimes({ count: 2 })">Reverse</v-btn>
    <p>Button Clicked Times: {{ clickedTimes }}</p>
    <p>random user api Loaded:{{ Load }}</p>
    <v-btn @click="Reload()">Reload</v-btn>
    <p>Button Clicked Times: {{ clickedTimes }}</p>
    <p>Female number: {{ FemaleNum }}</p>
    <p>Male number: {{ MaleNum }}</p>
    <label>Are there more than 2 women in data?</label>
    <v-btn @click="DetectGender('female')">Detect</v-btn>
    <br />
    <br />
    <label>Are there more than 2 men in data?</label>
    <v-btn @click="DetectGender('male')">Detect</v-btn>
  </div>
</template>

<script>
import { mapState, mapActions, mapMutations, mapGetters } from "vuex";
import PG from "@/store/plugin.js";
//import stockIndex from "@/store/stockIndex.js";
export default {
  data() {
    return {
      PG: PG,
      t: false,
      time: "",
    };
  },
  created() {
    setInterval(this.getNow, 1000);
  },
  mounted() {
    this.GetUser();
    console.log(this.$vuetify.breakpoint.mobile);
  },
  components: {},
  watch: {},
  computed: {
    ...mapState("stockIndex", [
      "txt",
      "demoObj",
      "isLoading",
      "clickedTimes",
      "Load",
    ]),
    ...mapGetters("stockIndex", ["FemaleNum", "MaleNum", "returnFn"]),
  },
  methods: {
    ...mapMutations("stockIndex", ["Loaded", "addTimes", "Setfalse"]),
    ...mapActions("stockIndex", ["GetUser", "ClickedActions"]),
    Reload() {
      this.Setfalse();
      this.GetUser();
      this.ClickedActions({ count: 2 });
    },
    getNow() {
      this.time = Date.now();
    },
    DetectGender(gd) {
      this.returnFn(gd);
    },
    //...mapActions("stockIndex", ["actInit", "actReadStockData"]),
  },
};
</script>

<style scoped></style>
