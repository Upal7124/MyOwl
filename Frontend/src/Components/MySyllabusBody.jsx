import { useState, useEffect } from "react";

const normalizeYouTubeUrl = (raw) => {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) return "";

  if (/^https?:\/\/(www\.)?youtube\.com\/watch\?/.test(value)) return value;

  const shortsMatch = value.match(/youtube\.com\/shorts\/([^?&/]+)/i);
  if (shortsMatch?.[1]) {
    return `https://www.youtube.com/watch?v=${shortsMatch[1]}`;
  }

  const embedMatch = value.match(/youtube\.com\/embed\/([^?&/]+)/i);
  if (embedMatch?.[1]) {
    return `https://www.youtube.com/watch?v=${embedMatch[1]}`;
  }

  const beMatch = value.match(/youtu\.be\/([^?&/]+)/i);
  if (beMatch?.[1]) {
    return `https://www.youtube.com/watch?v=${beMatch[1]}`;
  }

  const idMatch = value.match(/^[a-zA-Z0-9_-]{6,}$/);
  if (idMatch) {
    return `https://www.youtube.com/watch?v=${value}`;
  }

  return value;
};

const MySyllabusBody = ({ searchTerm }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/myowl");
      const data = await response.json();
      setUsers(data.data);
    } catch (error) {
      console.error("Error in fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  const filteredUsers = users.filter((user) =>
    user.Syllabus.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredUsers.map((user) => {
        console.log("YouTube fields:", {
          Youtube: user?.Youtube,
          YouTube: user?.YouTube,
        });

        const youtubeRaw = user?.Youtube ?? user?.YouTube;
        const youtubeHref = normalizeYouTubeUrl(youtubeRaw);

        return (
          <div
            key={user.IDS}
            className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-blue-500 hover:scale-105 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-white mb-4">
              {user.Syllabus}
            </h3>

            <div className="space-y-3">
              <p className="text-gray-300">
                <span className="font-semibold text-blue-400">Type:</span>{" "}
                {user.Type}
              </p>

              <p className="text-gray-300">
                <span className="font-semibold text-blue-400">
                  Last Revised:
                </span>{" "}
                {new Date(user.LastRev).toLocaleDateString()}
              </p>

              <a
                href={youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 bg-black hover:bg-white  hover:text-black text-white px-4 py-2 rounded-lg transition"
              >
                Watch
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MySyllabusBody;
