export default [
  {
    url: "/admin/service/itemlistview/list",
    method: "get",
    response: () => {
      return [
        {
          "itemlist": [
            {
              "activeBadges": [],
              "stockStatusText": "In Stock",
              "inStock": true,
              "savingsAmount": 150,
              "savingsText": "Save ₹150",
              "product_item_id": 1,
              "sku": "SZ-BTL-001",
              "title": "SINGLEBOTTLE001",
              "brand_name": "STUFFXBAGS",
              "is_variant_product": false,
              "is_primary_variant": false,
              "variant_count": 0,
              "manufacturer_model": "MDL-BTL-001",
              "final_price": 449,
              "mrp_price": 599,
              "selling_price": 449,
              "discount_percentage": 25,
              "has_active_discount": false,
              "available_stock": 150,
              "is_combo_product": false,
              "combo_child_count": 0,
              "created_at": "2026-03-06T21:53:13.321463Z",
              "category_name": "Sports",
              "sub_category_name": "Jogging",
              "child_sub_category_name": "Water Bottles"
            },
            {
              "activeBadges": [],
              "stockStatusText": "In Stock",
              "inStock": true,
              "savingsAmount": 700,
              "savingsText": "Save ₹700",
              "product_item_id": 2,
              "sku": "SZ-WCH-001",
              "title": "SINGLEWATCH001",
              "brand_name": "XMRTROOX",
              "is_variant_product": false,
              "is_primary_variant": false,
              "variant_count": 0,
              "manufacturer_model": "MDL-WCH-001",
              "final_price": 1799,
              "mrp_price": 2499,
              "selling_price": 1799,
              "discount_percentage": 28,
              "has_active_discount": false,
              "available_stock": 40,
              "is_combo_product": false,
              "combo_child_count": 0,
              "created_at": "2026-03-06T21:53:13.321463Z",
              "category_name": "Electronics",
              "sub_category_name": "Watches",
              "child_sub_category_name": "Analog Watches"
            },
            {
              "variantBadgeTextShort": "3+",
              "variantBadgeTextFull": "3+ Variants",
              "mobileCombinedBadgeText": "3+ Variants",
              "activeBadges": [
                {
                  "type": "VARIANT",
                  "text": "3+",
                  "position": "BOTTOM_CENTER"
                }
              ],
              "stockStatusText": "In Stock",
              "inStock": true,
              "savingsAmount": 500,
              "savingsText": "Save ₹500",
              "product_item_id": 5,
              "sku": "SZ-BAG-001NV",
              "title": "VARIANTBAG001-NAVY",
              "brand_name": "STUFFXBAGS",
              "is_variant_product": true,
              "is_primary_variant": false,
              "variant_count": 3,
              "manufacturer_model": "MDL-BAG-001",
              "final_price": 1399,
              "mrp_price": 1899,
              "selling_price": 1399,
              "discount_percentage": 26,
              "has_active_discount": false,
              "available_stock": 80,
              "is_combo_product": false,
              "combo_child_count": 0,
              "created_at": "2026-03-06T21:53:13.321463Z",
              "category_name": "Men",
              "sub_category_name": "Bags",
              "child_sub_category_name": "Laptop Bags"
            },
            {
              "comboBadgeTextShort": "COMBO",
              "comboBadgeTextFull": "COMBO OFFER",
              "mobileCombinedBadgeText": "COMBO",
              "activeBadges": [
                {
                  "type": "COMBO",
                  "text": "COMBO",
                  "position": "TOP_LEFT"
                }
              ],
              "stockStatusText": "In Stock",
              "inStock": true,
              "savingsAmount": 1000,
              "savingsText": "Save ₹1000",
              "product_item_id": 12,
              "sku": "SZ-CKT-001",
              "title": "COMBOCRICKETKIT001",
              "brand_name": "XMRTROOX",
              "is_variant_product": false,
              "is_primary_variant": false,
              "variant_count": 0,
              "manufacturer_model": "MDL-CKT-001",
              "final_price": 2999,
              "mrp_price": 3999,
              "selling_price": 2999,
              "discount_percentage": 25,
              "has_active_discount": false,
              "available_stock": 25,
              "is_combo_product": true,
              "combo_child_count": 3,
              "created_at": "2026-03-06T21:53:13.321463Z",
              "category_name": "Sports",
              "sub_category_name": "Cricket",
              "child_sub_category_name": "Bats"
            }
          ],
          "pagination": {
            "has_next": false,
            "page_size": 20,
            "returned_count": 4
          },
          "applied_filters": {
            "in_stock_only": true,
            "sort_by": "BEST_MATCH"
          }
        }
      ]
    }
  }
]