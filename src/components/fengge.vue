<template>
    <table border="1px" cellpadding="10px" v-if="dataSource">
        <tr><th>身份</th><th>主公</th><th>忠臣</th><th>反贼</th><th>内奸</th><th>总胜率</th></tr>
        <tr><td>胜率</td><td>{{((dataSource.ZHU1??0)*100).toFixed(2)}}%</td><td>{{(dataSource.ZHONG1*100).toFixed(2)}}%</td><th>{{(dataSource?.FAN1*100).toFixed(2)}}%</th><th>{{(dataSource.NEI1*100).toFixed(2)}}%</th><th>{{(dataSource?.QUAN1*100).toFixed(2)}}%</th></tr>
        <tr><td>胜率(最近30天)</td><td>{{((dataSource.ZHU2??0)*100).toFixed(2)}}%</td><td>{{(dataSource.ZHONG2*100).toFixed(2)}}%</td><th>{{(dataSource?.FAN2*100).toFixed(2)}}%</th><th>{{(dataSource.NEI2*100).toFixed(2)}}%</th><th>{{(dataSource?.QUAN2*100).toFixed(2)}}%</th></tr>
    </table>
</template>

<script lang="ts">


import { usePagination } from 'vue-request';
import { defineComponent } from 'vue';

import {getOverData}  from '../model/base';


export default defineComponent({
  setup() {
    const {
      data: dataSource,
      loading,
    } = usePagination(getOverData, {
      formatResult: (res: any) => res.data,
    });

    return {
      dataSource,
      loading,
    };
  }
});
</script>