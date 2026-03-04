<template>
  <div class="zongti">
      <div class="section">精彩回顾</div>
      <div class="section">
        <table border="1px" cellpadding="10px" v-if="dataSource">
          <tr><th>阵营</th><th>主忠</th><th>反贼</th><th>内奸</th><th>总胜率</th></tr>
          <tr v-for="item in dataSource['DATA']" :index="getIndex(item)">
            <th>{{item['TAB']}}</th>
            <th>{{((item['ZHU']*100.0/(item['ZHU']+item['FAN']+item['NEI']))).toFixed(2)}}%</th>
            <th>{{((item.FAN/(item.ZHU+item.FAN+item.NEI))*100).toFixed(2)}}%</th>
            <th>{{((item.NEI/(item.ZHU+item.FAN+item.NEI))*100).toFixed(2)}}%</th>
            <th>{{(((3/8*item.ZHU+1/2*item.FAN+1/8*item.NEI)/(item.ZHU+item.FAN+item.NEI))*100).toFixed(2)}}%</th>
          </tr>
        </table>
          
        <div class="box">
          <a-radio-group v-model:value="isRecent" :style="{ marginBottom: '0px' }">
              <a-radio-button value="recent">最近30天</a-radio-button>
              <a-radio-button value="all">所有数据</a-radio-button>
            </a-radio-group>
          <div class="ZHU" v-if="dataSource">
            <a-table
              :columns="columns"
              :row-key="(record: any) => record.id"
              :data-source="isRecent=='recent'?dataSource['T_R_ZHU']:dataSource['T_ZHU']"
              :loading="loading"
              :pagination="false"
              size="small"
            >
            <template #bodyCell="{ column, text }">
              <template 
                v-if="column.dataIndex == 'PERCENTAGE'" 
              >
              {{(text*100).toFixed(2)}}%
              </template>
            </template>
          </a-table>
        </div>
      </div>
    </div>
    <div class="section"> 数据王
    </div>
  </div>

</template>

<script lang="ts">


import { useRequest } from 'vue-request';
import { defineComponent ,ref } from 'vue';

import {getOverData}  from '../model/base';


export default defineComponent({
  setup() {
    const {
      data: dataSource,
      loading,
    } = useRequest(getOverData, {
      formatResult: (res: any) => res.data,
    });



    const isRecent = ref('recent');

    const columns = [
    {
      title: '主公',
      dataIndex: 'ZHU',
      width: '70px',
      sorter: {
        compare: (a:any, b:any) => a.ZHU.localeCompare(b.ZHU),
      },
    },
    {
      title: '登场次数',
      dataIndex: 'TOTAL',
      width: '90px',
      sorter: {
        compare: (a:any, b:any) => a.TOTAL-b.TOTAL,
      },
    },
    {
      title: '胜利次数',
      dataIndex: 'WIN',
      width: '90px',
      sorter: {
        compare: (a:any, b:any) => a.WIN-b.WIN,
      },
    },
    {
      title: '胜率',
      dataIndex: 'PERCENTAGE',
      width: '50px',
      sorter: {
        compare: (a:any, b:any) => a.PERCENTAGE-b.PERCENTAGE,
      },
    },
  ];


    const getIndex=(data: any ): number=>{
      if(!data['ZHU'])
        data['ZHU']=0;
      if(!data['FAN'])
        data['FAN']=0;
      if(!data['NEI'])
        data['NEI']=0;
      return data['INDEX'] as number;
    }



    return {
      dataSource,
      loading,
      getIndex,
      columns,
      isRecent,
    };
  }
});
</script>
<style>
 .zongti{
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  flex-flow: 1;
 }

 .section{
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
 }

 .ZHU{
  height:485px;
  overflow:auto;
 }

 .box{
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
 }
</style>