import { PosStore } from "@point_of_sale/app/store/pos_store";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";

patch(PosStore.prototype, {
    async setup() {
        const result = await super.setup(...arguments);
        this.sortProductBy = "default";
        return result;
    },
});

patch(ProductScreen.prototype, {
    get productsToDisplay() {
        const list = super.productsToDisplay;
        const sortMode = this.pos?.sortProductBy || "default";
        if (sortMode === "default") {
            return list;
        }
        const sorted = [...list];
        switch (sortMode) {
            case "name_asc":
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "name_desc":
                sorted.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case "price_asc":
                sorted.sort((a, b) => this.pos.getProductPrice(a) - this.pos.getProductPrice(b));
                break;
            case "price_desc":
                sorted.sort((a, b) => this.pos.getProductPrice(b) - this.pos.getProductPrice(a));
                break;
        }
        return sorted;
    },
});
