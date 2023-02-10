<script lang="ts">

import type { TableProps } from 'ant-design-vue';
import { usePagination } from 'vue-request';
import { computed, defineComponent,ref } from 'vue';

import {getBaseData} from '../model/base'

const columns = [
  {
    title: '日期',
    dataIndex: 'DATE',
    sorter: {
      compare: (a:any, b:any) => Date.parse(a.DATE.toString()) - Date.parse(b.DATE.toString()),
    },
    width: '200px',
  },
  {
    title: '主公',
    dataIndex: 'ZHU',
    sorter: {
      compare: (a:any, b:any) => a.ZHU.ROLE.localeCompare(b.ZHU.ROLE),
    },
  },
  {
    title: '忠臣',
    children: [
      {
        dataIndex: 'ZHONG1',
      },
      {
        dataIndex: 'ZHONG2',
      },
    ]
  },
  {
    title: '反贼',
    children: [
      {
        dataIndex: 'FAN1',
      },
      {
        dataIndex: 'FAN2',
      },
      {
        dataIndex: 'FAN3',
      },
      {
        dataIndex: 'FAN4',
      },
    ]
  },
  {
    title: '内奸',
    dataIndex: 'NEI',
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
    } = usePagination(getBaseData, {
      formatResult: (res: any) => res.data.results,
      pagination: {
        currentKey: 'page',
        pageSizeKey: 'results',
      },
    });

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
      <template 
        v-if="column.dataIndex !== 'DATE'" 
      >
        <div  :style="text.STYLE">
          <p>{{text.ROLE}}</p>
          <p>({{text.PLAYER}})</p>
        </div>
      </template>
    </template>
  </a-table>
</template>

<style scoped>
::deep(.ant-table-cell){
  padding: 0;
}
</style>