<script lang="ts">

import type { TableProps } from 'ant-design-vue';
import { useRequest } from 'vue-request';
import { defineComponent,ref,watch,h } from 'vue';
import type {Ref} from 'vue';

import {getRoleList}  from '../model/base';
import {getRoleZhu}  from '../model/player';
import AutoCompleteSearchBox from './input/AutoCompleteSearchBox.vue'
import TagGroup from './display/TagGroup.vue';
import { useStore } from "vuex";


import {
  SearchOutlined,
  PoweroffOutlined ,
} from '@ant-design/icons-vue';




export default defineComponent({
  components: {
    AutoCompleteSearchBox,
    TagGroup,
  },
  setup() {
    const { state,commit }=useStore();


    const {
      data: options_role,
    } = 
    useRequest(getRoleList,{
      formatResult: (res: any) => res.data.results as Array<any>,
    });

    const role=ref('');




    const {
      data,
      run,
      loading,
    } = 
    useRequest(getRoleZhu,{
      formatResult: (res: any) => res.data.results as any,
      defaultParams:[role.value],
    });


    const columns = [
    {
      title: '武将',
      dataIndex: 'ROLE',
      width: '140px',
      sorter: {
        compare: (a:any, b:any) => a.ROLE.localeCompare(b.ROLE),
      },
    },
    {
      title: '忠臣',
      dataIndex: 'ZHONG',
      sorter: {
        compare: (a:any, b:any) => a.ZHONG.PERCENTAGE - b.ZHONG.PERCENTAGE,
        multiple: 3,
      },
    },
    {
      title: '反贼',
      dataIndex: 'FAN',
      sorter: {
        compare: (a:any, b:any) => a.FAN.PERCENTAGE - b.FAN.PERCENTAGE,
        multiple: 1,
      },
    },
    {
      title: '内奸',
      dataIndex: 'NEI',
      sorter: {
        compare: (a:any, b:any) => a.NEI.PERCENTAGE - b.NEI.PERCENTAGE,
        multiple: 2,
      },
    },
    {
      title: '总胜率',
      dataIndex: 'QUAN',
      sorter: {
        compare: (a:any, b:any) => a.QUAN.PERCENTAGE - b.QUAN.PERCENTAGE,
      },
    },
    {
      title: '场次',
      dataIndex: 'TOTAL',
      sorter: {
        compare: (a:any, b:any) => a.TOTAL - b.TOTAL,
      },
    },
  ];

    const pagination = ref({
      total: (data as any).length,
      current: 1,
      pageSize: Math.floor((window.innerHeight-208)/39),
    });



    const handleTableChange: TableProps['onChange'] = (
      pag: any,
      filters: any,
      sorter: any,
    ) => {
      //let {pageSize,current}=pag;
      pagination.value.pageSize = pag.pageSize
      pagination.value.current = pag.current
    };



    const search=()=>{
        run(role.value);
    }
    //let isSearch=ref(false);

    const filterOption = (input: string, option: any) => {
      //return option.value.toUpperCase().indexOf(input.toUpperCase()) >= 0;
      return true;
    };

    //watch(count_player,run_player);
    const red =(b: boolean):string=>{
      let style="";
      if(b)
        style="color:red;";
      return style;
    }

    return {
      options_role,
      role,
      search,
      filterOption,
      loading,
      data,
      handleTableChange,
      pagination,
      red,columns,
    };
  },
});
</script>

<template>
<div class="fenxi2">

<div class="column" v-if="options_role">
    <a-auto-complete 
    v-model:value="role"
    :options="options_role" 
    placeholder="输入武将名称"
    :filter-option="filterOption"
    />
    <a-button type="primary" size="large"  @click="search">
        检索
    </a-button>
</div>
<a-table
    sticky
    :columns="columns"
    :row-key="(record: any) => record.id"
    :data-source="data"
    :pagination="pagination"
    :loading="loading"
    size="small"
    @change="handleTableChange"
  >
    <template #bodyCell="{ column, text }">
      <template 
        v-if="column.dataIndex !== 'ROLE'&&column.dataIndex !== 'TOTAL'" 
      >
        <a-popover placement="top" trigger="hover">
          <template #content>
            {{text.WIN}}/{{text.TOTAL}}
          </template>
        <p :style="red(text.RED)">{{(text.PERCENTAGE*100).toFixed(2)}}%</p>
      </a-popover>
      </template>
    </template>
  </a-table>

</div> 
</template>

<style scoped>
/* :deep(.ant-table.ant-table-small .ant-table-tbody > tr > td.ant-table-cell){
  padding: 7px;
} */

.fenxi2{
  display: -webkit-flex; /* Safari */
  display: flex;
  flex-direction:column;
  align-items:stretch;
}
.head{
  display: -webkit-flex; /* Safari */
  display: flex;
  flex-direction:column;
  align-items:flex-start;
}
.column{
  display: -webkit-flex; /* Safari */
  display: flex;
  flex-direction: row;
  align-items:flex-start;
}

.ant-select-auto-complete{
  width: 250px;
}

</style>