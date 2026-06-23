import { PosStore } from "@point_of_sale/app/services/pos_store";
import { patch } from "@web/core/utils/patch";

patch(PosStore.prototype, {
    async setup() {
        const result = await super.setup(...arguments);
        this.sortProductBy = "default";
        return result;
    },
    orderProductBySequenceAndFav(products) {
        const searchWord = this.searchProductWord.trim();
        const isSearchByWord = searchWord !== "";
        const sortMode = this.sortProductBy || "default";

        if (sortMode === "default") {
            return isSearchByWord
                ? products.sort((a, b) => b.is_favorite - a.is_favorite)
                : products.sort((a, b) => {
                      if (b.is_favorite !== a.is_favorite) {
                          return b.is_favorite - a.is_favorite;
                      } else if (a.pos_sequence !== b.pos_sequence) {
                          return a.pos_sequence - b.pos_sequence;
                      }
                      return a.name.localeCompare(b.name);
                  });
        }

        switch (sortMode) {
            case "name_asc":
                return products.sort((a, b) => a.name.localeCompare(b.name));
            case "name_desc":
                return products.sort((a, b) => b.name.localeCompare(a.name));
            case "price_asc":
                return products.sort((a, b) => (a.list_price || 0) - (b.list_price || 0));
            case "price_desc":
                return products.sort((a, b) => (b.list_price || 0) - (a.list_price || 0));
        }
    },
});
