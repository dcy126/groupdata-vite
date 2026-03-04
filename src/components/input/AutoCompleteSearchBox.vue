<template>
  <div class="certain-category-search-wrapper" style="width: 250px;">
    <a-auto-complete
      v-model:value="value"
      class="certain-category-search"
      dropdown-class-name="certain-category-search-dropdown"
      :dropdown-match-select-width="500"
      style="width: 250px;"
      :options="options"
      :filter-option="filterOption"
      :placeholder="haveSearch?null:placeholder" 
    ><!-- @search="search" -->
      <!-- <template #option="item">
          <span>
            {{ item }}
          </span>
      </template> -->
      <a-input-search 
        v-if="haveSearch"
        :placeholder="placeholder" 
        size="large" 
        @search="search"
        :enter-button="isSearch"
      >
      </a-input-search>
    </a-auto-complete>
  </div>
  </template>
  <script lang="ts">
  import { defineComponent, ref } from 'vue';
  import { UserOutlined } from '@ant-design/icons-vue';

  export default defineComponent({
    components: {
      UserOutlined,
    },
    props:{
      placeholder: String,
      // value: {
      //   type: String,
      //   default: '',
      // },
      search: Function,
      options: {
        type: Array,
        default:ref<any[]>([
          { value: 'Burns Bay Road' },
          { value: 'Downing Street' },
          { value: 'Wall Street' },
        ])
      },
      isSearch: Boolean,
      haveSearch:{
        type: Boolean,
        default: true,
      }
    },
    setup() {
      // const { 
      //   placeholder,
      //   search,
      //   options,
      // }=defineProps({
      //   placeholder: String,
      //   search: Function,
      //   options: Array<String>,
      // });
      const filterOption = (input: string, option: any) => {
        return option.value.toUpperCase().indexOf(input.toUpperCase()) >= 0;
      };
      const value=ref('');
      return {
        // placeholder,
        // search,
        // options,
        filterOption,
        value,
      };
    },
  });
  </script>
  <!-- <style scoped>
  .certain-category-search-dropdown .ant-select-dropdown-menu-item-group-title {
    color: #666;
    font-weight: bold;
  }
  
  .certain-category-search-dropdown .ant-select-dropdown-menu-item-group {
    border-bottom: 1px solid #f6f6f6;
  }
  
  .certain-category-search-dropdown .ant-select-dropdown-menu-item {
    padding-left: 16px;
  }
  
  .certain-category-search-dropdown .ant-select-dropdown-menu-item.show-all {
    text-align: center;
    cursor: default;
  }
  
  .certain-category-search-dropdown .ant-select-dropdown-menu {
    max-height: 300px;
  }
  </style> -->