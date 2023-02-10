<script lang="ts">

import type { TableProps } from 'ant-design-vue';
import { usePagination } from 'vue-request';
import { computed, defineComponent,ref } from 'vue';

import {getRoleData} from '../model/base'

const columns = [
  {
    title: '武将',
    dataIndex: 'ROLE',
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


export default defineComponent({
  setup() {
    const {
      data: dataSource,
      run,
      loading,
      current,
      pageSize,
    } = usePagination(getRoleData, {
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
      run({
        results: pag.pageSize!,
        page: pag?.current,
        sortField: sorter.field,
        sortOrder: sorter.order,
        ...filters,
      });
    };


    return {
      dataSource,
      pagination,
      loading,
      columns,
      handleTableChange,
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
      <template  v-if="column.dataIndex === 'WEIGHT'">
        {{(text*100).toFixed(2)}}%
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
</template>

<style scoped>
::deep(.ant-table-cell){
  padding: 0;
}
</style>