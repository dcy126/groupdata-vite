<template>
    <div class="tag-group">
        <p class="tag-lable">标签:</p>
        <template v-for="(tag, index) in tags" :key="index">
            <a-tag 
                :color="tag.active?'blue':'default'"
                closable 
                @close="close(index)" 
                @click=" change(!tag.active,index)"
            >
                {{tag.label}}
            </a-tag>
        </template>
    </div>
  </template>
  <script  lang="ts">
  import { defineComponent,computed } from 'vue'
  import { useStore } from "vuex";

  export default defineComponent({
    props:{
        type: { type: String, default: 'searchPalyerTags' },
    },
    setup(props) {
        const { state,commit }=useStore();
        
        let tags = computed(()=>{
            return state[props.type];
        })
        const close=(index :number)=>{
            commit('deleteTag',{label:index,type:props.type});
        }

        const change=(checked: boolean,index :number)=>{
            commit('changeTag',{type:props.type,label:index,active:checked});
        }
        return {
            tags,
            close,
            change,
        }
    },
  });
  </script>
  <style>
    .tag-group{
        display: flex;
        flex-direction:row;
        width: 300px;
        height: 40px;
        align-items:center;
    }
    .tag-lable{
        height: 25px;
        margin: auto 5px;
    }
    .ant-tag{
        height: 25px;
    }
  </style>