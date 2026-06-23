# -*- coding: utf-8 -*-
{
    'name': "MZ POS Product Sorting",
    'summary': "Enhance the Point of Sale product screen with advanced product sorting capabilities, allowing cashiers to quickly reorder products by name or price in ascending or descending order directly from the search bar.",
    'description': """
    This module enhances the Odoo Point of Sale interface by adding a dedicated sort dropdown menu positioned next to the product search bar in the ProductScreen header.
    
    Key Features:
    - Seamless integration into the existing POS product screen layout
    - Five sorting modes to choose from:
      • Default — respects the original POS sort order (favorites, sequence, name)
      • Name (A-Z) — alphabetically ascending by product name
      • Name (Z-A) — alphabetically descending by product name
      • Price (Low-High) — ascending by product list price
      • Price (High-Low) — descending by product list price
    - Visually consistent with the native search bar styling for a polished look
    - Reactive sorting — product list updates instantly on selection change
    - Works with both category-grouped and flat product views
    - No configuration required; install and use immediately
    
    Ideal for retail environments where cashiers frequently need to locate products by name or compare prices during the checkout process.
    """,
    'author': "MZ Apps",
    'contributors': [
        'Moaz Elbahr <moazelbahr@gmail.com>',
    ],
    'category': 'Point of Sale',
    'version': '17.0.1.0.0',
    'depends': ['point_of_sale'],
    'data': [],
    'assets': {
        'point_of_sale._assets_pos': [
            'mz_pos_product_sorting/static/src/**/*',
        ],
    },
    'images': [
        'static/description/banner.png',
    ],
    'application': True,
    'installable': True,
    'auto_install': False,
    'license': 'LGPL-3',
}
