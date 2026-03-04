<script lang="ts">

import type { TableProps } from 'ant-design-vue';
import { useRequest } from 'vue-request';
import {  defineComponent,ref,watch } from 'vue';
import type {Ref} from 'vue';

import {getRoleData} from '../model/base'
//import {useRequest} from 'vue-request'
import AutoCompleteSearchBox from './input/AutoCompleteSearchBox.vue'
import TagGroup from './display/TagGroup.vue';
import { useStore } from "vuex";
import { useRouter } from "vue-router";



export default defineComponent({
  components: {
    AutoCompleteSearchBox,
    TagGroup,
  },
  setup() {
    const {
      data: dataSource,
      loading,
    } = 
    useRequest(getRoleData,{
      formatResult: (res: any) => res.data.results,
    });
    const { state,commit }=useStore();
    const router=useRouter();

    const columns = [
    {
      title: '武将',
      dataIndex: 'ROLE',
      width: '100px',
      sorter: {
        compare: (a:any, b:any) => a.ROLE.localeCompare(b.ROLE),
      },
    },
    {
      title: '主公',
      dataIndex: 'ZHU',
      sorter: {
        compare: (a:any, b:any) => a.ZHU.PERCENTAGE - b.ZHU.PERCENTAGE,
        multiple: 2,
      },
    },
    {
      title: '忠臣',
      dataIndex: 'ZHONG',
      sorter: {
        compare: (a:any, b:any) => a.ZHONG.PERCENTAGE - b.ZHONG.PERCENTAGE,
        multiple: 2,
      },
    },
    {
      title: '反贼',
      dataIndex: 'FAN',
      sorter: {
        compare: (a:any, b:any) => a.FAN.PERCENTAGE - b.FAN.PERCENTAGE,
        multiple: 2,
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
      title: '加权胜率',
      dataIndex: 'WEIGHT',
      sorter: {
        compare: (a:any, b:any) => a.WEIGHT - b.WEIGHT,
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
    // const {
    //   data: dataSource,
    //   run,
    //   loading,
    //   current,
    //   pageSize,
    // } = usePagination(getRoleData, {
    //   formatResult: (res: any) => res.data.results,
    //   pagination: {
    //     currentKey: 'page',
    //     pageSizeKey: 'results',
    //   },
    // });

    const pagination = ref({
      total: (dataSource as any).length,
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

    let data:any;
    let options:Ref<any[]>=ref([]);
    let isShowSearch=ref(false);
    watch(dataSource,async (newQuestion: any,oldQuestion: any)=>{
      if(!oldQuestion&&newQuestion)
      {      
        data =JSON.parse(JSON.stringify(dataSource.value));
        options.value= data.map((val: any)=>{
          return { value: val.ROLE };
        });
        isShowSearch.value=true;
      }
    })

    const updateData=(isSearch: boolean)=>{
      if(isSearch)
      {
        let temp=state.searchRoleTags.map((val:any, index:number, array:Array<any>)=>{
          if(val.active)
            return val.label;
        });
        dataSource.value=data.filter((val:any, index:number, array:Array<any>)=>{
            return temp.some((t: string)=>{
              if(val.ROLE===t)
                return true;
              return false;   
            });
        });
      }
      else
      {
        dataSource.value=JSON.parse(JSON.stringify(data));
      }
    }

    const search=(str:string)=>{
      if(str && str.trim().length > 0){
        commit('addTag',{type:'searchRoleTags',label:str});
        isSearch.value=true;
      }
      else{
        isSearch.value=!isSearch.value;
      }
      updateData(isSearch.value);
    }
    let isSearch=ref(false);

    const fenxi=(str:string)=>{
      commit('changeCurrent',{c:'c_role',str:str});
      router.push('/fenxi');
    }

    return {
      dataSource,
      pagination,
      loading,
      columns,
      handleTableChange,
      isShowSearch,
      options,
      isSearch,
      search,
      fenxi,
    };
  },
});
</script>

<template>
<div class="wujiang">
  <div class="tool">
    <AutoCompleteSearchBox 
      v-if='isShowSearch' 
      :options="options" 
      placeholder="输入武将名称"
      :search="search"
      :isSearch="isSearch"
    />
    <TagGroup type="searchRoleTags"/>
  </div>
  <a-table
    :columns="columns"
    :row-key="(record: any) => record.id"
    :data-source="dataSource"
    :pagination="pagination"
    :loading="loading"
    size="small"
    @change="handleTableChange"
  >
    <template #bodyCell="{ column, text }">
      <template  v-if="column.dataIndex === 'WEIGHT'">
        {{(text*100).toFixed(2)}}%
      </template>
      <template  v-if="column.dataIndex === 'ROLE'">
        <a-button type="link" @click="fenxi(text)">{{text}}</a-button>
      </template>
      <template 
        v-if="column.dataIndex !== 'ROLE'
          &&column.dataIndex !== 'TOTAL'
          &&column.dataIndex !== 'WEIGHT'" 
      >
        <a-popover placement="top" trigger="hover">
          <template #content>
            {{text.WIN}}/{{text.TOTAL}}
          </template>
        {{(text.PERCENTAGE*100).toFixed(2)}}%
      </a-popover>
      </template>
    </template>
  </a-table>
</div>
</template>

<style scoped>
.wujiang{
  display: -webkit-flex; /* Safari */
  display: flex;
  flex-direction:column;
  align-items:stretch;
}
.tool{
  display: -webkit-flex; /* Safari */
  display: flex;
  flex-direction:row;
  align-items:flex-start;
}
::deep(.ant-table-cell){
  padding: 0;
}
</style>