import { strapi } from "@strapi/client";

const client = strapi({
    baseURL: "http://localhost:1337/api",
});

export default async function ProductsPage() {
    const { data: products } = await client
        .collection("products")
        .find({
            filters: {
                availible: {
                    $eq: true,
                },
            },
        });

    return (
        <main
            style={{
                maxWidth: "900px",
                margin: "0 auto",
                padding: "40px 20px",
                fontFamily: "system-ui, sans-serif",
                background: "#fafafa",
            }}
        >
            <header style={{ marginBottom: "30px" }}>
                <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
                    Products
                </h1>
                <p style={{ color: "#666" }}>
                    A simple list of items coming from Strapi. Yes, it survived the API.
                </p>
            </header>

            <div style={{ display: "grid", gap: "16px" }}>
                {products?.map((product: any) => (
                    <article
                        key={product.documentId}
                        style={{
                            background: "white",
                            border: "1px solid #eee",
                            borderRadius: "12px",
                            padding: "16px",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                        }}
                    >
                        <h2 style={{ margin: "0 0 8px", fontSize: "20px" }}>
                            {product.name}
                        </h2>

                        {product.description && (
                            <p style={{ margin: "0 0 12px", color: "#555" }}>
                                {product.description}
                            </p>
                        )}

                        <details style={{ fontSize: "12px", color: "#888" }}>
                            <summary>raw data</summary>
                            <pre style={{ whiteSpace: "pre-wrap" }}>
                {JSON.stringify(product, null, 2)}
              </pre>
                        </details>
                    </article>
                ))}
            </div>
        </main>
    );
}