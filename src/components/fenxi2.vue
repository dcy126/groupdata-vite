<script lang="ts">

import type { TableProps } from 'ant-design-vue';
import { useRequest } from 'vue-request';
import { defineComponent,ref,watch,h } from 'vue';
import type {Ref} from 'vue';

import {getPlayerList,getRoleList}  from '../model/base';
import {getPlayerCompare,getRoleCompare}  from '../model/player';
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
      // data: options_player,
      data: options_player,
    } = 
    useRequest(getPlayerList,{
      formatResult: (res: any) => res.data.results as Array<any>,
    });


    const {
      data: options_role,
    } = 
    useRequest(getRoleList,{
      formatResult: (res: any) => res.data.results as Array<any>,
    });

    const role_1=ref('');
    const role_2=ref('');
    const player_1=ref('');
    const player_2=ref('');


    const title_1=ref('');
    const title_2=ref('');
    

    let isPlayer=ref(true);


    // watch(dataSource,async (newQuestion: any,oldQuestion: any)=>{
    //   if(!oldQuestion&&newQuestion)
    //   {      
    //     isShowSearch.value=true;
    //   }
    // })

    // const updateData=(isSearch: boolean)=>{
    //   if(isSearch)
    //   {
    //     let temp=state.searchPalyerTags.map((val:any, index:number, array:Array<any>)=>{
    //       if(val.active)
    //         return val.label;
    //     });
    //     dataSource.value=data.filter((val:any, index:number, array:Array<any>)=>{
    //         return temp.some((t: string)=>{
    //           if(val.PLAYER===t)
    //             return true;
    //           return false;   
    //         });
    //     });
    //   }
    //   else
    //   {
    //     dataSource.value=JSON.parse(JSON.stringify(data));
    //   }
    // }


    const {
      data: data_player,
      run: run_player,
      } = 
    useRequest(getPlayerCompare,{
      formatResult: (res: any) => res.data as any,
      defaultParams:[player_1.value,player_2.value],
    });


    const {
      data: data_role,
      run: run_role,
    } = 
    useRequest(getRoleCompare,{
      formatResult: (res: any) => res.data as any,
      defaultParams:[role_1.value,role_2.value],
    });



    const search= async (isP:boolean)=>{
      if(isP){
        if(player_1.value==player_2.value)
        {
          alert("同一个玩家不能比较");
          return;
        }
          
        run_player(player_1.value,player_2.value,);
        await new Promise((resolve) => setTimeout(resolve, 500));
        title_1.value=player_1.value;
        title_2.value=player_2.value;
        isPlayer.value=true;

      }
      else{

        if(role_1.value==role_2.value)
        {
          alert("同一个武将不能比较");
          return;
        }
        run_role(role_1.value,role_2.value,);
        await new Promise((resolve) => setTimeout(resolve, 500));
        title_1.value=role_1.value;
        title_2.value=role_2.value;
        isPlayer.value=false;

      }
    }
    //let isSearch=ref(false);

    const filterOption = (input: string, option: any) => {
      //return option.value.toUpperCase().indexOf(input.toUpperCase()) >= 0;
      return true;
    };

    //watch(count_player,run_player);

    return {
      options_player,options_role,
      role_1,role_2,player_1,player_2,
      data_player,data_role,
      title_1,title_2,
      search,
      filterOption,
      isPlayer,
    };
  },
});
</script>

<template>
<div class="fenxi2">
  <div class="head">
    <!-- v-if='isShowSearch' -->
    <div class="column"  v-if="options_player">
        <a-auto-complete  
        v-model:value="player_1"
        :options="options_player" 
        placeholder="输入玩家名称"
        :filter-option="filterOption"
        />
        <a-auto-complete  
        v-model:value="player_2"
        :options="options_player" 
        placeholder="输入玩家名称"
        :filter-option="filterOption"
        />
        <a-button type="primary" size="large" @click="search(true);">
          玩家对比
        </a-button>
    </div>
    <div class="column" v-if="options_role">
        <a-auto-complete 
        v-model:value="role_1"
        :options="options_role" 
        placeholder="输入武将名称"
        :filter-option="filterOption"
        />
        <a-auto-complete 
        v-model:value="role_2"
        :options="options_role" 
        placeholder="输入武将名称"
        :filter-option="filterOption"
        />
        <a-button type="primary" size="large"  @click="search(false);">
          武将对比
        </a-button>
    </div>
  </div>
  <!-- v-if="!isUpdate" -->
  <div v-if='isPlayer'>
  <table border="1px" cellpadding="10px">
        <tr><th colspan='4'>{{title_1}}VS{{title_2}}</th></tr>
        <tr><th colspan='4'>对战场次：{{data_player['SUM_BUTONG']}}</th></tr>
        <tr>
            <th>{{title_1}}胜率</th>
            <th>{{((data_player['ROLE1_WIN']*100.0/data_player['SUM_BUTONG'])).toFixed(2)}}%</th>
            <th>{{title_2}}胜率</th>
            <th>{{((data_player['ROLE2_WIN']*100.0/data_player['SUM_BUTONG'])).toFixed(2)}}%</th>
        </tr>
        <tr><th colspan='4'>队友场次：{{data_player['SUM_TONG']}}</th></tr>
        <tr>
            <th colspan='2'>同阵营胜率</th>
            <th colspan='2'>{{((data_player['TWO_WIN']/data_player['SUM_TONG'])*100).toFixed(2)}}%</th>    
        </tr>   
    </table>
  </div>

  <div v-else>
  <table border="1px" cellpadding="10px">
        <tr><th colspan='4'>{{title_1}}VS{{title_2}}</th></tr>
        <tr><th colspan='4'>对战场次：{{data_role['SUM_BUTONG']}}</th></tr>
        <tr>
            <th>{{title_1}}胜率</th>
            <th>{{((data_role['ROLE1_WIN']*100.0/data_role['SUM_BUTONG'])).toFixed(2)}}%</th>
            <th>{{title_2}}胜率</th>
            <th>{{((data_role['ROLE2_WIN']*100.0/data_role['SUM_BUTONG'])).toFixed(2)}}%</th>
        </tr>
        <tr><th colspan='4'>队友场次：{{data_role['SUM_TONG']}}</th></tr>
        <tr>
            <th colspan='2'>同阵营胜率</th>
            <th colspan='2'>{{((data_role['TWO_WIN']/data_role['SUM_TONG'])*100).toFixed(2)}}%</th>    
        </tr>   
    </table>
  </div>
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