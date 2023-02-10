<script lang="ts">

import type { TableProps } from 'ant-design-vue';
import { usePagination } from 'vue-request';
import { computed, defineComponent,ref } from 'vue';

import {getPlayerData}  from '../model/base';

const columns = [
  {
    title: '玩家',
    dataIndex: 'PLAYER',
    sorter: true,
    width: '100px',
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


export default defineComponent({
  setup() {
    const {
      data: dataSource,
      run,
      loading,
      current,
      pageSize,
    } = usePagination(getPlayerData, {
      formatResult: (res: any) => res.data.results,
      pagination: {
        currentKey: 'page',
        pageSizeKey: 'results',
      },
    });

    pageSize.value=Math.floor((window.innerHeight-208)/39);

    const pagination = computed(() => ({
      total: (dataSource as any).length,
      current: current.value,
      pageSize: pageSize.value,
    }));

    const handleTableChange: TableProps['onChange'] = (
      pag: any,
      filters: any,
      sorter: any,
    ) => {
      //let {pageSize,current}=pag;
      run({ 
        results: pag.pageSize!,
        page: pag?.current,
        sortField: sorter.field,
        sortOrder: sorter.order,
        ...filters,
      });
    };

    const red =(b: boolean):string=>{
      let style="";
      if(b)
        style="color:red;";
      return style;
    }

    return {
      dataSource,
      pagination,
      loading,
      columns,
      handleTableChange,
      red,
    };
  },
});
</script>

<template>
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
</template>

<style scoped>
::deep(.ant-table-cell){
  padding: 0;
}
</style>