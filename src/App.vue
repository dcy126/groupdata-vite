<script  lang="ts">
import { defineComponent,ref,computed,nextTick,provide } from 'vue'
import { MailOutlined,AppstoreOutlined,SettingOutlined } from "@ant-design/icons-vue"
import { useStore } from "vuex";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "component_name",
  components: {
    MailOutlined,
    AppstoreOutlined,
    SettingOutlined,
  },
  setup() {
    const { state,commit }=useStore();
    const router=useRouter();
    const current = ref<string[]>(['wanjia']);
    const handleClick=({ key}:{key:string})=>{
      router.replace(key);
    }
    let recent = computed(():number=>{
      return state.recent;
    })
    const checked = (b:boolean)=>{
      commit('setRecent',b);
      reload();
    };

    let isShow=ref(true);

    const reload = ()=>{
      isShow.value=false;
      nextTick(()=>{
        isShow.value=true
      })
    };

    provide('reload',reload);
    
    return {
      current,
      handleClick,
      checked,
      recent,
      isShow,
      reload,
      changeCurrentRole:state.changeCurrentRole
    };
  },
})
</script>

<template>
<a-layout>
    <a-layout-header>
      <a-dropdown >
        <a class="ant-dropdown-link" @click.prevent>
            <SettingOutlined />
        </a>
        <template #overlay>
          <a-menu>
            <p>筛选数据</p>
            <a-menu-divider />
            最近30天<a-switch :checked="recent" @click="checked"/>
          </a-menu>
        </template>
      </a-dropdown>
      <a-menu v-model:selectedKeys="current" mode="horizontal" theme="dark" @click="handleClick">
        <a-menu-item key="yuanshi">
          原始数据
        </a-menu-item>
        <a-menu-item key="wujiang">
          武将数据
        </a-menu-item>
        <a-menu-item key="wanjia">
            玩家数据
        </a-menu-item>
        <a-menu-item key="zongti">
            数据总览
        </a-menu-item>
        <a-menu-item key="fengge">
            风格偏好
        </a-menu-item>
        <a-menu-item key="fenxi">
          武将分析
        </a-menu-item>
        <a-menu-item key="fenxi2">
          关联分析
        </a-menu-item>
        <a-menu-item key="fenxi3">
          主公分析
        </a-menu-item>
      </a-menu>
    </a-layout-header>
    <a-layout-content>
      <router-view v-if="isShow"></router-view>
    </a-layout-content>
    <a-layout-footer>
      <p>Cu</p>
      <p>Data Copyright 胡桃泽莉莉 蝎之痕 一抹晚霞</p>
    </a-layout-footer>
  </a-layout>
</template>

<style scoped>
/* header {
  line-height: 1.5;
  max-height: 100vh;
} */

.logo {
  display: block;
  margin: 0 auto 2rem;
}

.ant-layout-header {
  display: flex;
  padding: 0;
}

/* .ant-btn-icon-only.ant-btn-lg{
  height: 64px;
  width: 50px;
  background: #001529;
  border: 0;
} */
.ant-dropdown-trigger{
  padding-top: 3px;
  width: 50px;
}
.anticon{
  
  font-size: 25px;
  color: aliceblue;
}
  p{
    opacity: 0.5;
    margin-top: 0.5em;
    width: 100%;
    text-align: center;

    color: rgb(102, 102, 102);
    font-size: 12px;
    line-height: 1.5;
  }

</style>
