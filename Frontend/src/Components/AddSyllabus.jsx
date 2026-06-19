const AddSyllabus = ({ isOpen, setIsOpen }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-3xl border border-slate-700 bg-[#1E293B] p-8 shadow-2xl"
      >
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">
              Add Study Material
            </h2>
            <p className="mt-1 text-slate-400">
              Upload a topic, PDF and YouTube resource.
            </p>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-3xl bg-slate-700 text-xl text-slate-300 transition hover:text-white hover:cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form className="space-y-6">
          {/* Topic */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Topic
            </label>

            <input
              type="text"
              placeholder="Enter topic name..."
              className="w-full rounded-xl border border-slate-600 bg-[#0F172A] px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* PDF */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Upload PDF
            </label>

            <input
              type="file"
              accept=".pdf"
              className="w-full rounded-xl border border-dashed border-slate-600 bg-[#0F172A] px-4 py-3 text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white file:hover:bg-blue-700"
            />
          </div>

          {/* YouTube */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              YouTube Link
            </label>

            <input
              type="url"
              placeholder="https://youtube.com/..."
              className="w-full rounded-xl border border-slate-600 bg-[#0F172A] px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-slate-300 transition hover:bg-slate-700 hover:cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 hover:scale-105 hover:cursor-pointer"
            >
              Save Material
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSyllabus;
