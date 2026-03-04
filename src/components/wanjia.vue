<script lang="ts">

import type { TableProps } from 'ant-design-vue';
import { useRequest } from 'vue-request';
import { defineComponent,ref,watch } from 'vue';
import type {Ref} from 'vue';

import {getPlayerData}  from '../model/base';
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
    const { state,commit }=useStore();
    const router=useRouter();
    const {
      data: dataSource,
      loading,
    } = 
    useRequest(getPlayerData,{
      formatResult: (res: any) => res.data.results as Array<any>,
    });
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

    const columns = [
    {
      title: '玩家',
      dataIndex: 'PLAYER',
      width: '140px',
      sorter: {
        compare: (a:any, b:any) => a.PLAYER.localeCompare(b.PLAYER),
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

    const red =(b: boolean):string=>{
      let style="";
      if(b)
        style="color:red;";
      return style;
    }


    let data:any;
    let options:Ref<any[]>=ref([]);
    let isShowSearch=ref(false);
    watch(dataSource,async (newQuestion: any,oldQuestion: any)=>{
      if(!oldQuestion&&newQuestion)
      {      
        data =JSON.parse(JSON.stringify(dataSource.value));
        options.value= data.map((val: any)=>{
          return { value: val.PLAYER };
        });
        isShowSearch.value=true;
      }
    })

    const updateData=(isSearch: boolean)=>{
      if(isSearch)
      {
        let temp=state.searchPalyerTags.map((val:any, index:number, array:Array<any>)=>{
          if(val.active)
            return val.label;
        });
        dataSource.value=data.filter((val:any, index:number, array:Array<any>)=>{
            return temp.some((t: string)=>{
              if(val.PLAYER===t)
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
        commit('addTag',{type:'searchPalyerTags',label:str});
        isSearch.value=true;
      }
      else{
        isSearch.value=!isSearch.value;
      }
      updateData(isSearch.value);
    }
    let isSearch=ref(false);

    const fengge=(str:string)=>{
      commit('changeCurrent',{c:'c_player',str:str});
      router.push('/fengge');
    }

    return {
      dataSource,
      pagination,
      loading,
      columns,
      handleTableChange,
      red,
      options,
      isShowSearch,
      search,
      isSearch,
      fengge,
    };
  },
});
</script>

<template>
<div class="wanjia">
  <div class="tool">
    <AutoCompleteSearchBox 
      v-if='isShowSearch' 
      :options="options" 
      placeholder="输入玩家名称"
      :search="search"
      :isSearch="isSearch"
    />
    <TagGroup/>
  </div>
  <a-table
    sticky
    :columns="columns"
    :row-key="(record: any) => record.id"
    :data-source="dataSource"
    :pagination="pagination"
    :loading="loading"
    size="small"
    @change="handleTableChange"
  >
    <template #bodyCell="{ column, text }">
      <template  v-if="column.dataIndex === 'PLAYER'">
        <a-button type="link" @click="fengge(text)">{{text}}</a-button>
      </template>
      <template 
        v-if="column.dataIndex !== 'PLAYER'&&column.dataIndex !== 'TOTAL'" 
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

.wanjia{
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
:deep(.ant-table.ant-table-small .ant-table-tbody > tr > td.ant-table-cell>p){
  position: absolute;
  top: 50%;
  transform: translate(0, -50%);
}

/* :deep(.ant-table-summary) {
  display: table-header-group;
}

:deep(.ant-table.ant-table-small tfoot.ant-table-summary > tr > td.ant-table-cell) {
  padding: 5px;
}

:deep(.ant-table-sticky-holder){
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.3s;
} */
</style>