import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import useDebounce from "@/hooks/useDebounce";
import { fetchAllProducts } from "@/lib/api";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishlist } from "@/store/slices/wishlistSlice";
import { setLastToastMessage } from "@/lib/toastState";

const ITEMS_PER_PAGE = 10;

export default function ProductsPage({
  products,
  categories,
  page,
  totalPages,
  selectedCategory,
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState(router.query.search || "");
  const debounceStatusRef = useRef({
    lastSearchTerm: "",
    searchCount: 0,
  });

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      window.getDebounceStatus = () => debounceStatusRef.current;
    }
  }, []);

  useEffect(() => {
    if (!debouncedSearchTerm && !debounceStatusRef.current.lastSearchTerm) {
      return;
    }

    debounceStatusRef.current = {
      lastSearchTerm: debouncedSearchTerm,
      searchCount: debounceStatusRef.current.searchCount + 1,
    };
  }, [debouncedSearchTerm]);

  const filteredBySearch = useMemo(() => {
    if (!debouncedSearchTerm) {
      return products;
    }

    return products.filter((product) =>
      product.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
  }, [products, debouncedSearchTerm]);

  const updateQuery = (nextQuery) => {
    router.push(
      {
        pathname: "/products",
        query: {
          ...router.query,
          ...nextQuery,
        },
      },
      undefined,
      { shallow: false }
    );
  };

  const handleCategoryChange = (category) => {
    const query = {
      ...router.query,
      page: 1,
    };

    if (category) {
      query.category = category;
    } else {
      delete query.category;
    }

    updateQuery(query);
  };

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
  };

  const handlePageChange = (nextPage) => {
    updateQuery({ page: nextPage });
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    const message = "Item added to cart!";
    setLastToastMessage(message);
    toast.success(message);
  };

  const handleToggleWishlist = (product) => {
    dispatch(toggleWishlist(product));
    const message = "Wishlist updated!";
    setLastToastMessage(message);
    toast.info(message);
  };

  return (
    <>
      <Head>
        <title>Products | GPP Store</title>
        <meta
          name="description"
          content="Browse products with server-side rendering, category filters, and pagination."
        />
      </Head>

      <section className="mb-5 rounded-lg border border-slate-200 bg-white p-4">
        <h1 className="mb-3 text-2xl font-bold">All Products</h1>

        <div className="mb-4">
          <label htmlFor="search" className="mb-1 block text-sm font-semibold">
            Search products
          </label>
          <input
            id="search"
            data-testid="search-input"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by title (debounced 300ms)"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange("")}
            className={`rounded px-3 py-2 text-sm font-semibold ${
              !selectedCategory ? "bg-sky-600 text-white" : "bg-slate-100"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              data-testid={
                category === "electronics" ? "category-filter-electronics" : undefined
              }
              onClick={() => handleCategoryChange(category)}
              className={`rounded px-3 py-2 text-sm font-semibold ${
                selectedCategory === category ? "bg-sky-600 text-white" : "bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {filteredBySearch.length === 0 ? (
        <p className="rounded-md bg-white p-4 text-sm text-slate-700">
          No products found for this filter.
        </p>
      ) : (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredBySearch.map((product) => (
            <article
              key={product.id}
              data-testid="product-item"
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="relative mb-3 h-44 w-full">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h2 className="line-clamp-2 font-semibold">{product.title}</h2>
              <p className="mt-1 text-sm text-slate-600">Category: {product.category}</p>
              <p className="mt-1 font-bold text-slate-900">${product.price.toFixed(2)}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href={`/products/${product.id}`}
                  className="rounded bg-sky-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  View
                </Link>
                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="rounded bg-emerald-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleWishlist(product)}
                  className="rounded bg-amber-500 px-3 py-2 text-xs font-semibold text-white"
                >
                  Wishlist
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      <section className="mt-6 flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4">
        <button
          type="button"
          data-testid="pagination-prev"
          onClick={() => handlePageChange(page - 1)}
          disabled={page <= 1}
          className="rounded bg-slate-100 px-4 py-2 text-sm font-semibold disabled:opacity-50"
        >
          Previous
        </button>
        <p className="text-sm font-semibold">
          Page {page} of {totalPages}
        </p>
        <button
          type="button"
          data-testid="pagination-next"
          onClick={() => handlePageChange(page + 1)}
          disabled={page >= totalPages}
          className="rounded bg-slate-100 px-4 py-2 text-sm font-semibold disabled:opacity-50"
        >
          Next
        </button>
      </section>
    </>
  );
}

export async function getServerSideProps(context) {
  try {
    const pageFromQuery = Number(context.query.page || 1);
    const page = Number.isNaN(pageFromQuery) || pageFromQuery < 1 ? 1 : pageFromQuery;
    const selectedCategory = context.query.category || "";

    const allProducts = await fetchAllProducts();
    const categories = [...new Set(allProducts.map((product) => product.category))];

    const categoryFiltered = selectedCategory
      ? allProducts.filter((product) => product.category === selectedCategory)
      : allProducts;

    const totalPages = Math.max(1, Math.ceil(categoryFiltered.length / ITEMS_PER_PAGE));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    const pagedProducts = categoryFiltered.slice(start, start + ITEMS_PER_PAGE);

    return {
      props: {
        products: pagedProducts,
        categories,
        page: safePage,
        totalPages,
        selectedCategory,
      },
    };
  } catch (error) {
    return {
      props: {
        products: [],
        categories: [],
        page: 1,
        totalPages: 1,
        selectedCategory: "",
      },
    };
  }
}
