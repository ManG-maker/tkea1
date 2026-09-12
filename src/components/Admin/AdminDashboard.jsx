import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown, ChevronUp, Edit3, GripVertical, ImagePlus, LayoutDashboard, LoaderCircle, Plus, Save, Star, Trash2, X } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://tkea237-backend.onrender.com";
const emptyForm = {
  title: "",
  model: "",
  color: "",
  year: "",
  mileage: "",
  price: "",
  description: "",
};

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { error: text };
  }
  if (!response.ok) throw new Error(data?.error || data?.message || "Request failed");
  return data;
}

const toSlug = (value) => `${value || "car"}-${Date.now()}`
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/(^-|-$)/g, "");

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [merchant, setMerchant] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [removedImageIds, setRemovedImageIds] = useState([]);
  const [dragIndex, setDragIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState({ type: "", text: "" });

  const carsCategory = useMemo(
    () => categories.find((category) => category.name.toLowerCase() === "cars"),
    [categories]
  );

  const loadData = async () => {
    setLoading(true);
    try {
      const [productData, categoryData, merchantData] = await Promise.all([
        request("/api/products?mode=admin"),
        request("/api/categories"),
        request("/api/merchants"),
      ]);
      setProducts(Array.isArray(productData) ? productData : []);
      setCategories(Array.isArray(categoryData) ? categoryData : []);
      setMerchant(merchantData?.[0] || null);
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const ensureSetup = async () => {
    let category = carsCategory;
    if (!category) {
      category = await request("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Cars" }),
      });
      setCategories((current) => [...current, category]);
    }

    let activeMerchant = merchant;
    if (!activeMerchant) {
      activeMerchant = await request("/api/merchants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Tkea237 Cars", description: "Cars managed through the admin dashboard" }),
      });
      setMerchant(activeMerchant);
    }
    return { category, activeMerchant };
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []);
    const accepted = [];
    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        setNotice({ type: "error", text: `${file.name} is not an image.` });
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        setNotice({ type: "error", text: `${file.name} is larger than 5 MB.` });
        continue;
      }
      accepted.push({
        key: `${file.name}-${file.lastModified}-${crypto.randomUUID()}`,
        file,
        previewUrl: URL.createObjectURL(file),
        url: "",
        publicId: "",
        status: "local",
      });
    }
    if (accepted.length) {
      setGallery((current) => [...current, ...accepted]);
      setNotice({ type: "", text: "" });
    }
    event.target.value = "";
  };

  const removeGalleryImage = async (index) => {
    const image = gallery[index];
    if (!image) return;
    if (image.id) {
      setRemovedImageIds((current) => [...current, image.id]);
    } else if (image.publicId) {
      try {
        await request("/api/main-image", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicId: image.publicId }),
        });
      } catch (error) {
        setNotice({ type: "error", text: error.message });
        return;
      }
    }
    if (image.previewUrl?.startsWith("blob:")) URL.revokeObjectURL(image.previewUrl);
    setGallery((current) => current.filter((_, imageIndex) => imageIndex !== index));
  };

  const moveGalleryImage = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= gallery.length) return;
    setGallery((current) => {
      const next = [...current];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const uploadGallery = async () => {
    const next = [...gallery];
    const localImages = next.filter((image) => image.status === "local");
    if (!localImages.length) return next;
    setUploading(true);
    try {
      for (const image of localImages) {
        const index = next.findIndex((candidate) => candidate.key === image.key);
        next[index] = { ...next[index], status: "uploading" };
        setGallery([...next]);
        const payload = new FormData();
        payload.append("uploadedFile", image.file);
        const result = await request("/api/main-image", { method: "POST", body: payload });
        next[index] = { ...next[index], url: result.url, publicId: result.publicId, status: "uploaded" };
        setGallery([...next]);
      }
      return next;
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    gallery.forEach((image) => {
      if (image.previewUrl?.startsWith("blob:")) URL.revokeObjectURL(image.previewUrl);
    });
    setGallery([]);
    setRemovedImageIds([]);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setNotice({ type: "", text: "" });
    try {
      const { category, activeMerchant } = await ensureSetup();
      const uploadedGallery = await uploadGallery();
      const current = editingId ? products.find((product) => product.id === editingId) : null;
      const cover = uploadedGallery[0];
      const body = {
        merchantId: current?.merchantId || activeMerchant.id,
        categoryId: current?.categoryId || category.id,
        title: form.title || "Untitled car",
        model: form.model || null,
        color: form.color || null,
        year: form.year ? Number(form.year) : null,
        mileage: form.mileage ? Number(form.mileage) : null,
        price: form.price === "" ? 0 : Number(form.price),
        description: form.description || "",
        manufacturer: form.model || "Car",
        slug: current?.slug || toSlug(form.title || form.model || "car"),
        mainImage: cover?.url || current?.mainImage || "",
        mainImagePublicId: cover?.publicId || current?.mainImagePublicId || null,
        inStock: current?.inStock ?? 1,
        rating: current?.rating || 5,
      };
      const result = await request(editingId ? `/api/products/${editingId}` : "/api/products", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (editingId) {
        await Promise.all(removedImageIds.map((imageId) => request(`/api/images/item/${imageId}`, { method: "DELETE" })));
      }
      await Promise.all(uploadedGallery.map((image, sortOrder) => {
        const imageBody = { productID: result.id, image: image.url, publicId: image.publicId || null, sortOrder };
        if (image.id) {
          return request(`/api/images/item/${image.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sortOrder }),
          });
        }
        return request("/api/images", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(imageBody),
        });
      }));
      setProducts((currentProducts) => editingId
        ? currentProducts.map((product) => product.id === editingId ? result : product)
        : [result, ...currentProducts]);
      setNotice({ type: "success", text: editingId ? "Car updated successfully." : "Car added to your inventory." });
      resetForm();
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    } finally {
      setSaving(false);
    }
  };

  const editProduct = async (product) => {
    setEditingId(product.id);
    setForm({
      title: product.title || "",
      model: product.model || "",
      color: product.color || "",
      year: product.year || "",
      mileage: product.mileage || "",
      price: product.price ?? "",
      description: product.description || "",
    });
    try {
      const images = await request(`/api/images/${product.id}`);
      setGallery((images || []).map((image) => ({
        key: image.imageID,
        id: image.imageID,
        previewUrl: image.image,
        url: image.image,
        publicId: image.publicId || "",
        status: "uploaded",
      })));
    } catch {
      setGallery(product.mainImage ? [{ key: product.id, previewUrl: product.mainImage, url: product.mainImage, publicId: product.mainImagePublicId || "", status: "uploaded" }] : []);
    }
    setRemovedImageIds([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (product) => {
    if (!window.confirm(`Delete ${product.title || "this car"}?`)) return;
    try {
      await request(`/api/products/${product.id}`, { method: "DELETE" });
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setNotice({ type: "success", text: "Car deleted." });
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    }
  };

  const toggleSoldOut = async (product) => {
    try {
      const updated = await request(`/api/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, inStock: product.inStock ? 0 : 1 }),
      });
      setProducts((current) => current.map((item) => item.id === product.id ? updated : item));
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    }
  };

  const busy = saving || uploading;

  return (
    <div className="min-h-screen bg-[#f5f7f4] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 border-b border-[#dfe7df] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#4a8e5a]">TKEA237 / Admin workspace</p>
            <h1 className="text-3xl font-black tracking-tight text-[#16321f] sm:text-4xl">Cars inventory</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#607066]">Add, edit, publish, and retire car listings from one calm workspace. Images are stored in Cloudinary and product data in Aiven.</p>
          </div>
          <Link to="/" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cddacf] bg-white px-4 py-2.5 text-sm font-semibold text-[#315c3d] shadow-sm transition hover:border-[#4a8e5a] hover:bg-[#f1f7f1]">
            <LayoutDashboard size={17} /> View storefront
          </Link>
        </div>

        {notice.text && <div className={`mb-6 rounded-xl border px-4 py-3 text-sm font-medium ${notice.type === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-[#b8d5bd] bg-[#edf7ef] text-[#286238]"}`}>{notice.text}</div>}

        <div className="grid gap-8 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <section className="h-fit rounded-2xl border border-[#dfe7df] bg-white p-5 shadow-[0_18px_50px_rgba(27,62,36,0.07)] sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6c8472]">{editingId ? "Edit listing" : "New listing"}</p><h2 className="mt-1 text-2xl font-bold text-[#193824]">{editingId ? "Refine this car" : "Add a car"}</h2></div>
              {editingId && <button type="button" onClick={resetForm} className="text-sm font-semibold text-[#587060] hover:text-[#193824]">Cancel edit</button>}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <div className="mb-2 flex items-end justify-between gap-3">
                  <div><p className="block text-sm font-semibold text-[#304a37]">Vehicle photos</p><p className="mt-1 text-xs text-[#718073]">The first photo is the cover shown in your inventory.</p></div>
                  <span className="text-xs font-bold text-[#6c8472]">{gallery.length} selected</span>
                </div>
                <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#bfd2c1] bg-[#f7faf6] px-5 text-center transition hover:border-[#4a8e5a] hover:bg-[#f0f7f0]">
                  <ImagePlus className="mb-3 text-[#4a8e5a]" size={28} />
                  <span className="text-sm font-bold text-[#315c3d]">Choose one or more photos</span><span className="mt-1 text-xs text-[#718073]">JPG, PNG, WEBP up to 5 MB each</span>
                  <input type="file" accept="image/*" multiple onChange={handleFileChange} className="sr-only" />
                </label>
                {gallery.length > 0 && <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {gallery.map((image, index) => <div key={image.key} draggable onDragStart={() => setDragIndex(index)} onDragOver={(event) => event.preventDefault()} onDrop={() => { if (dragIndex !== null) moveGalleryImage(dragIndex, index); setDragIndex(null); }} className={`group relative overflow-hidden rounded-2xl border bg-[#f1f5f0] ${index === 0 ? "border-[#4a8e5a] ring-2 ring-[#4a8e5a]/20" : "border-[#d5e1d6]"}`}>
                    <img src={image.previewUrl || image.url} alt={`Vehicle ${index + 1}`} className="aspect-[4/3] w-full object-cover" />
                    <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-bold text-[#315c3d] shadow-sm"><GripVertical size={12} /> {index === 0 ? <><Star size={11} fill="currentColor" /> Cover</> : index + 1}</div>
                    <button type="button" onClick={() => removeGalleryImage(index)} aria-label={`Remove photo ${index + 1}`} className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#294a31] shadow-lg transition hover:bg-red-50 hover:text-red-600"><X size={16} /></button>
                    <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100"><button type="button" onClick={() => moveGalleryImage(index, index - 1)} disabled={index === 0} className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-[#315c3d] shadow disabled:opacity-40" title="Move photo earlier"><ChevronUp size={15} /></button><button type="button" onClick={() => moveGalleryImage(index, index + 1)} disabled={index === gallery.length - 1} className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-[#315c3d] shadow disabled:opacity-40" title="Move photo later"><ChevronDown size={15} /></button><button type="button" onClick={() => moveGalleryImage(index, 0)} disabled={index === 0} className="flex-1 rounded-lg bg-[#245b35]/95 px-2 py-2 text-[10px] font-bold text-white shadow disabled:opacity-40">Make cover</button></div>
                    {image.status === "uploading" && <div className="absolute inset-0 flex items-center justify-center bg-[#193824]/65 text-white"><LoaderCircle className="animate-spin" size={18} /></div>}
                  </div>)}
                </div>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[['title','Listing title','e.g. 2020 Toyota Corolla'],['model','Model','e.g. Corolla 1.8 Hybrid'],['color','Color','e.g. Pearl white']].map(([key,label,placeholder]) => <label key={key} className="text-sm font-semibold text-[#304a37]">{label}<input value={form[key]} onChange={(e) => setForm({...form,[key]:e.target.value})} placeholder={placeholder} className="mt-2 w-full rounded-xl border border-[#d6e0d7] bg-white px-3.5 py-3 font-normal text-[#1d3323] outline-none transition placeholder:text-[#a0ada3] focus:border-[#4a8e5a] focus:ring-4 focus:ring-[#4a8e5a]/10" /></label>)}
                <label className="text-sm font-semibold text-[#304a37]">Year<input type="number" min="1886" max="2100" value={form.year} onChange={(e) => setForm({...form,year:e.target.value})} placeholder="e.g. 2020" className="mt-2 w-full rounded-xl border border-[#d6e0d7] px-3.5 py-3 font-normal outline-none focus:border-[#4a8e5a] focus:ring-4 focus:ring-[#4a8e5a]/10" /></label>
                <label className="text-sm font-semibold text-[#304a37]">Mileage<input type="number" min="0" value={form.mileage} onChange={(e) => setForm({...form,mileage:e.target.value})} placeholder="km" className="mt-2 w-full rounded-xl border border-[#d6e0d7] px-3.5 py-3 font-normal outline-none focus:border-[#4a8e5a] focus:ring-4 focus:ring-[#4a8e5a]/10" /></label>
                <label className="text-sm font-semibold text-[#304a37]">Price<input type="number" min="0" value={form.price} onChange={(e) => setForm({...form,price:e.target.value})} placeholder="USD" className="mt-2 w-full rounded-xl border border-[#d6e0d7] px-3.5 py-3 font-normal outline-none focus:border-[#4a8e5a] focus:ring-4 focus:ring-[#4a8e5a]/10" /></label>
              </div>
              <label className="block text-sm font-semibold text-[#304a37]">Description<textarea rows="4" value={form.description} onChange={(e) => setForm({...form,description:e.target.value})} placeholder="Condition, service history, and anything buyers should know" className="mt-2 w-full resize-y rounded-xl border border-[#d6e0d7] px-3.5 py-3 font-normal outline-none focus:border-[#4a8e5a] focus:ring-4 focus:ring-[#4a8e5a]/10" /></label>
              <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#245b35] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#245b35]/20 transition hover:bg-[#1a4628] disabled:cursor-wait disabled:opacity-60">{busy ? <LoaderCircle className="animate-spin" size={18} /> : editingId ? <Save size={18} /> : <Plus size={18} />}{busy ? "Saving listing..." : editingId ? "Save changes" : "Publish car"}</button>
            </form>
          </section>

          <section>
            <div className="mb-4 grid grid-cols-3 gap-3">
              {[['Listings', products.length],['Available', products.filter((p) => p.inStock).length],['Sold out', products.filter((p) => !p.inStock).length]].map(([label,value]) => <div key={label} className="rounded-2xl border border-[#dfe7df] bg-white px-4 py-4 shadow-sm"><p className="text-xs font-bold uppercase tracking-wider text-[#718073]">{label}</p><p className="mt-1 text-2xl font-black text-[#193824]">{value}</p></div>)}
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#dfe7df] bg-white shadow-[0_18px_50px_rgba(27,62,36,0.07)]">
              <div className="flex items-center justify-between border-b border-[#e7eee7] px-5 py-4"><div><h2 className="font-bold text-[#193824]">Your inventory</h2><p className="text-xs text-[#718073]">Live records from the backend</p></div><button type="button" onClick={loadData} className="text-sm font-semibold text-[#397048] hover:text-[#193824]">Refresh</button></div>
              {loading ? <div className="flex items-center justify-center gap-2 p-12 text-sm text-[#718073]"><LoaderCircle className="animate-spin" size={18} /> Loading inventory</div> : products.length === 0 ? <div className="p-12 text-center"><p className="font-semibold text-[#315c3d]">No cars yet</p><p className="mt-1 text-sm text-[#718073]">Publish your first listing from the form.</p></div> : <div className="divide-y divide-[#e7eee7]">{products.map((product) => <article key={product.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"><div className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-[#f1f5f0] sm:w-32">{product.mainImage ? <img src={product.mainImage} alt={product.title} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-xs text-[#829186]">No image</div>}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="truncate font-bold text-[#193824]">{product.title}</h3><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${product.inStock ? "bg-[#edf7ef] text-[#286238]" : "bg-[#fff1f1] text-[#b23b3b]"}`}>{product.inStock ? "Available" : "Sold out"}</span></div><p className="mt-1 text-sm text-[#718073]">{product.model || "Car listing"}{product.year ? ` · ${product.year}` : ""}{product.mileage ? ` · ${product.mileage.toLocaleString()} km` : ""}</p><p className="mt-2 font-bold text-[#397048]">${Number(product.price || 0).toLocaleString()}</p></div><div className="flex shrink-0 items-center gap-2"><button type="button" onClick={() => toggleSoldOut(product)} title={product.inStock ? "Mark sold out" : "Mark available"} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6e0d7] text-[#397048] hover:bg-[#edf7ef]">{product.inStock ? <Check size={16} /> : <Plus size={16} />}</button><button type="button" onClick={() => editProduct(product)} title="Edit listing" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6e0d7] text-[#397048] hover:bg-[#edf7ef]"><Edit3 size={16} /></button><button type="button" onClick={() => deleteProduct(product)} title="Delete listing" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"><Trash2 size={16} /></button></div></article>)}</div>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
