export default [
  {
    url: "/admin/service/itemlistview/list",
    method: "get",
    response: () => {
      return [
        {
          id: 1,
          name: "iPhone 15",
          price: 80000
        },
        {
          id: 2,
          name: "Samsung S24",
          price: 75000
        }
      ]
    }
  }
]