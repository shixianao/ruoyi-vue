<template>
  <el-select
    style="width: 320px"
    v-model="value"
    filterable
    clearable
    :disabled="disabled"
    :placeholder="placeholder"
    @change="changeSelect"
    v-scroll="getMore"
  >
    <el-option
      v-for="item in options"
      :key="item[valueName]"
      :label="item[labelName]"
      :value="item[valueName]"
    >
    </el-option>
  </el-select>
</template>

<script>
export default {
  props: {
    options: {
      type: Array,
      require: true,
      default: () => [],
    },
    placeholder: {
      type: String,
      default: "",
    },
    labelName: {
      type: String,
      default: "label",
    },
    valueName: {
      type: String,
      default: "value",
    },
    type: {
      type: String,
      default: "",
    },
    id: {
      type: String,
      default: "",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  directives: {
    scroll: {
      bind(el, binding) {
        const warpEl = el.querySelector(
          ".el-select-dropdown .el-select-dropdown__wrap"
        );
        // 滚动事件放在binding变量上，便于在unbind中取出销毁该事件
        binding.handleScroll = function () {
          if (this.scrollTop + this.clientHeight >= this.scrollHeight) {
            binding?.value();
          }
        };
        warpEl.addEventListener("scroll", binding.handleScroll);
      },
    },
  },
  data() {
    return {
      value: "",
    };
  },
  watch: {
    id(newVal) {
      this.value = newVal;
    },
  },
  created() {},
  methods: {
    changeSelect() {
      this.$emit("changeSelect", { type: this.type, value: this.value });
    },
    getMore() {
      this.$emit("getMoreList", { type: this.type });
    },
  },
};
</script>

<style>
</style>