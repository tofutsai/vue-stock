import axios from "axios";
const state = {
  txt: "IIIINNNDDDEEEXXX",
  demoObj: { name: "TTT", age: 18 },
  isLoading: false,
  clickedTimes: 0,
  Load: false,
  users: [],
};

const getters = {
  FemaleNum(state) {
    return state.users.filter((item) => item.gender == "female").length;
  },
  MaleNum(state, getters) {
    return state.users.length - getters.FemaleNum;
  },
  returnFn(state) {
    return function DetectGender(gd) {
      if (state.users.filter(item => item.gender == gd).length > 2)
        console.log("There are over 2 " + gd + " in data");
      else console.log("No over 2 " + gd + " in data");
    };
  },
};

const actions = {
  GetUser(context) {
    axios
      .get("https://randomuser.me/api/?results=5")
      .then(function(response) {
        var data = response.data.results;
        context.commit("dataLoaded");
        context.commit("setUserInfo", data);
        context.dispatch("AnotherActions");
      })
      .catch(function(error) {
        console.log(error);
      });
  },
  AnotherActions() {
    console.log("Another Actions run!");
  },
  ClickedActions({ commit }, payload) {
    commit("addTimes", payload);
  },
};

const mutations = {
  Loaded(state) {
    state.isLoading = !state.isLoading;
  },
  addTimes(state, payload) {
    state.clickedTimes = state.clickedTimes + payload.count;
  },
  MyMutations(state) {
    console.log("MyMutations run!");
    state.Load = true;
  },
  Setfalse(state) {
    state.Load = false;
  },
  dataLoaded(state) {
    state.Load = true;
  },
  setUserInfo(state, payload) {
    state.users = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
