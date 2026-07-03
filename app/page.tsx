import { strapi } from "@strapi/client";

const client = strapi({
  baseURL: "http://localhost:1337/api",
});

export default async function ProductsPage() {
  const { data: phones } = await client
      .collection("phones")
      .find();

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
          {phones?.map((phone: any) => (
              <article
                  key={phone.documentId}
                  style={{
                    background: "white",
                    border: "1px solid #eee",
                    borderRadius: "12px",
                    padding: "16px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
              >
                <h2 style={{ margin: "0 0 8px", fontSize: "20px" }}>
                  {phone.name}
                </h2>

                {phone.description && (
                    <p style={{ margin: "0 0 12px", color: "#555" }}>
                        {phone.description?.children?.[0]?.text}
                    </p>
                )}

                <details style={{ fontSize: "12px", color: "#888" }}>
                  <summary>raw data</summary>
                  <pre style={{ whiteSpace: "pre-wrap" }}>
                {JSON.stringify(phone, null, 2)}
              </pre>
                </details>
              </article>
          ))}
        </div>
      </main>
  );
}