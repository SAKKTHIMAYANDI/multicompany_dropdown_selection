{
    "name": "Company Switcher Search",
    "summary": "Search, sort and select all companies in the Odoo company switcher.",
    "version": "19.0.1.1.0",
    "author": "USA Software Technologies",
    "website": "https://usa-software-technologies.odoo.com/",
    "support": "usasoftwaretechnologies@gmail.com",
    "category": "Productivity",
    "depends": ["web"],
    "data": [],
    "assets": {
        "web.assets_backend": [
            "multicompany_dropdown_selection/static/src/scss/switch_company_menu.scss",
            "multicompany_dropdown_selection/static/src/js/switch_company_menu.js",
            "multicompany_dropdown_selection/static/src/xml/switch_company_menu.xml"
        ]
    },
    "icon": "/multicompany_dropdown_selection/static/description/icon.png",
    "images": [
        "static/description/banner.jpeg"
    ],
    "price": 15.0,
    "currency": "EUR",
    "license": "OPL-1",
    "installable": True,
    "application": False,
    "auto_install": False
}
