export default [
    {
        url: "/admin/service/categories/hierarchy",
        method: "get",
        response: () => {
            return [
                [
                    {
                        "id": 1,
                        "code": "OFFERS",
                        "name": "Offers",
                        "order": 1,
                        "subCategories": [
                            {
                                "id": 1,
                                "code": "TODAYS_DEALS",
                                "name": "Today's Deals",
                                "order": 1,
                                "children": [
                                    {
                                        "id": 1,
                                        "code": "10PERCENT",
                                        "name": "Flat 10% Percent Discount ",
                                        "order": 1
                                    },
                                    {
                                        "id": 2,
                                        "code": "20PERCENT",
                                        "name": "Flat 20% Percent Discount ",
                                        "order": 2
                                    }
                                ]
                            },
                            {
                                "id": 2,
                                "code": "BULK_BUY_DISCOUNTS",
                                "name": "Bulk Buy Discounts",
                                "order": 2,
                                "children": [
                                    {
                                        "id": 3,
                                        "code": "60PERCENTBUY2",
                                        "name": "Clearance Sale: 60% for Buy 2 ",
                                        "order": 1
                                    },
                                    {
                                        "id": 4,
                                        "code": "BUY2GET1",
                                        "name": "Clearance Sale: Buy2 Get 1",
                                        "order": 2
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "id": 2,
                        "code": "MEN",
                        "name": "Men",
                        "order": 2,
                        "subCategories": [
                            {
                                "id": 3,
                                "code": "BAGS",
                                "name": "Bags",
                                "order": 1,
                                "children": [
                                    {
                                        "id": 5,
                                        "code": "LAPTOP_BAGS",
                                        "name": "Laptop Bags",
                                        "order": 1
                                    },
                                    {
                                        "id": 6,
                                        "code": "BACKPACKS",
                                        "name": "Backpacks",
                                        "order": 2
                                    },
                                    {
                                        "id": 7,
                                        "code": "LUGGAGE_TRAVEL",
                                        "name": "Luggage & Travel",
                                        "order": 3
                                    }
                                ]
                            },
                            {
                                "id": 4,
                                "code": "SHOES",
                                "name": "Shoes",
                                "order": 2,
                                "children": [
                                    {
                                        "id": 8,
                                        "code": "FORMAL_SHOES",
                                        "name": "Formal Shoes",
                                        "order": 1
                                    },
                                    {
                                        "id": 9,
                                        "code": "CASUAL_SHOES",
                                        "name": "Casual Shoes",
                                        "order": 2
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "id": 3,
                        "code": "WOMEN",
                        "name": "Women",
                        "order": 3,
                        "subCategories": [
                            {
                                "id": 5,
                                "code": "BAGS",
                                "name": "Bags",
                                "order": 1,
                                "children": [
                                    {
                                        "id": 10,
                                        "code": "OFFICE_BAGS",
                                        "name": "Office Bags",
                                        "order": 1
                                    },
                                    {
                                        "id": 11,
                                        "code": "HANDBAGS",
                                        "name": "Handbags",
                                        "order": 2
                                    },
                                    {
                                        "id": 12,
                                        "code": "TOTE",
                                        "name": "Tote",
                                        "order": 3
                                    },
                                    {
                                        "id": 13,
                                        "code": "SLING_BAGS",
                                        "name": "Sling Bags",
                                        "order": 4
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "id": 4,
                        "code": "ELECTRONICS",
                        "name": "Electronics",
                        "order": 4,
                        "subCategories": [
                            {
                                "id": 6,
                                "code": "MOBILE_ACCESSORIES",
                                "name": "Mobile Accessories",
                                "order": 1,
                                "children": [
                                    {
                                        "id": 14,
                                        "code": "SCREEN_PROTECTORS",
                                        "name": "Screen Protectors",
                                        "order": 1
                                    },
                                    {
                                        "id": 15,
                                        "code": "BACK_COVERS",
                                        "name": "Back Covers",
                                        "order": 2
                                    }
                                ]
                            },
                            {
                                "id": 7,
                                "code": "CAR_ACCESSORIES",
                                "name": "Car Accessories",
                                "order": 2,
                                "children": [
                                    {
                                        "id": 16,
                                        "code": "SEAT_PILLOWS",
                                        "name": "Seat Pillows & Cushions",
                                        "order": 1
                                    },
                                    {
                                        "id": 17,
                                        "code": "MISCELLANEOUS",
                                        "name": "Miscellaneous",
                                        "order": 2
                                    }
                                ]
                            },
                            {
                                "id": 8,
                                "code": "WATCHES",
                                "name": "Watches",
                                "order": 3,
                                "children": [
                                    {
                                        "id": 18,
                                        "code": "ANALOG_WATCHES",
                                        "name": "Analog Watches",
                                        "order": 1
                                    },
                                    {
                                        "id": 19,
                                        "code": "DIGITAL_WATCHES",
                                        "name": "Digital Watches",
                                        "order": 2
                                    },
                                    {
                                        "id": 20,
                                        "code": "FITNESS_TRACKERS",
                                        "name": "Fitness Trackers",
                                        "order": 3
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "id": 5,
                        "code": "SPORTS",
                        "name": "Sports",
                        "order": 5,
                        "subCategories": [
                            {
                                "id": 9,
                                "code": "CRICKET",
                                "name": "Cricket",
                                "order": 1,
                                "children": [
                                    {
                                        "id": 21,
                                        "code": "BATS",
                                        "name": "Bats",
                                        "order": 1
                                    },
                                    {
                                        "id": 22,
                                        "code": "BALLS",
                                        "name": "Balls",
                                        "order": 2
                                    }
                                ]
                            },
                            {
                                "id": 10,
                                "code": "BADMINTON",
                                "name": "Badminton",
                                "order": 2,
                                "children": [
                                    {
                                        "id": 23,
                                        "code": "RACKET",
                                        "name": "Racket",
                                        "order": 1
                                    },
                                    {
                                        "id": 24,
                                        "code": "CORK",
                                        "name": "Cork",
                                        "order": 2
                                    }
                                ]
                            },
                            {
                                "id": 11,
                                "code": "JOGGING",
                                "name": "Jogging",
                                "order": 3,
                                "children": [
                                    {
                                        "id": 25,
                                        "code": "WATER_BOTTLES",
                                        "name": "Water Bottles",
                                        "order": 1
                                    },
                                    {
                                        "id": 26,
                                        "code": "KNEE_CAP",
                                        "name": "Knee Cap",
                                        "order": 2
                                    }
                                ]
                            },
                            {
                                "id": 12,
                                "code": "EXERCISE",
                                "name": "Exercise",
                                "order": 4,
                                "children": [
                                    {
                                        "id": 27,
                                        "code": "YOGA_MAT",
                                        "name": "Yoga Mat",
                                        "order": 1
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "id": 6,
                        "code": "BABY_KIDS",
                        "name": "Baby & Kids",
                        "order": 6,
                        "subCategories": [
                            {
                                "id": 13,
                                "code": "TOYS",
                                "name": "Toys",
                                "order": 1,
                                "children": [
                                    {
                                        "id": 28,
                                        "code": "EDUCATIONAL_TOYS",
                                        "name": "Educational Toys",
                                        "order": 1
                                    },
                                    {
                                        "id": 29,
                                        "code": "PUZZLES",
                                        "name": "Puzzles",
                                        "order": 2
                                    },
                                    {
                                        "id": 30,
                                        "code": "BOARD_GAMES",
                                        "name": "Board Games",
                                        "order": 3
                                    }
                                ]
                            },
                            {
                                "id": 14,
                                "code": "ESSENTIALS",
                                "name": "Essentials",
                                "order": 2,
                                "children": [
                                    {
                                        "id": 31,
                                        "code": "GROWTH_TOOLS",
                                        "name": "Growth Tools",
                                        "order": 1
                                    },
                                    {
                                        "id": 32,
                                        "code": "BATHTUBS",
                                        "name": "Bathtubs",
                                        "order": 2
                                    },
                                    {
                                        "id": 33,
                                        "code": "SLEEPING_MAT",
                                        "name": "Sleeping Mat",
                                        "order": 3
                                    },
                                    {
                                        "id": 34,
                                        "code": "MOSQUITO_NETS",
                                        "name": "Mosquito Nets",
                                        "order": 4
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "id": 7,
                        "code": "PET_SUPPLIES",
                        "name": "Pet Supplies",
                        "order": 7,
                        "subCategories": [
                            {
                                "id": 15,
                                "code": "TOYS",
                                "name": "Toys",
                                "order": 1,
                                "children": [
                                    {
                                        "id": 35,
                                        "code": "COTTON_ROPES",
                                        "name": "Cotton Ropes",
                                        "order": 1
                                    }
                                ]
                            },
                            {
                                "id": 16,
                                "code": "VEST",
                                "name": "Vest",
                                "order": 2,
                                "children": [
                                    {
                                        "id": 36,
                                        "code": "DOG_CAT_HARNESS",
                                        "name": "Dog & Cat Harness",
                                        "order": 1
                                    }
                                ]
                            }
                        ]
                    }
                ]
            ]
        }
    }
]