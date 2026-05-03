import { reactive } from 'vue'

export const cart = reactive({
  items: [],

  add(product) {
    this.items.push(product)
  },

  remove(index) {
    this.items.splice(index, 1)
  },

  get total() {
    return this.items.reduce((sum, item) => sum + item.price, 0)
  },
})
