"use client";
import React, { useState } from "react";
import { Plus, Edit, Trash2, X, Check, Eye, EyeOff } from "lucide-react";
import { RichTextEditor } from "@/components/admin/RichTextEditor";

const initialBlogs = [
  { id: "1", title: "Khám Phá Họ Hương Gỗ Trong Nước Hoa", author: "Thùy Trang", date: "2026-03-20", published: true, content: "<h2>Giới thiệu</h2><p>Họ hương gỗ mang đến sự ấm áp và chiều sâu...</p>" },
  { id: "2", title: "Nghệ Thuật Xếp Lớp (Layering) Mùi Hương", author: "Hải Anh", date: "2026-03-15", published: true, content: "<h2>Layering là gì?</h2><p>Nghệ thuật kết hợp nhiều mùi hương...</p>" },
  { id: "3", title: "Top 5 Nước Hoa Mùa Hè Dành Cho Nữ", author: "Minh Huyền", date: "2026-03-10", published: false, content: "<p>Bản nháp...</p>" }
];

export default function AdminBlogPage() {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [isEditing, setIsEditing] = useState(false);
  const [currentBlog, setCurrentBlog] = useState({ id: "", title: "", author: "Admin", date: "", published: false, content: "" });

  const handleEdit = (blog: any) => {
    setCurrentBlog(blog);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này?")) {
      setBlogs(blogs.filter(b => b.id !== id));
    }
  };

  const handleTogglePublish = (id: string) => {
    setBlogs(blogs.map(b => b.id === id ? { ...b, published: !b.published } : b));
  };

  const handleSave = () => {
    if (!currentBlog.title.trim()) {
      alert("Vui lòng nhập tiêu đề");
      return;
    }
    
    if (currentBlog.id) {
      setBlogs(blogs.map(b => b.id === currentBlog.id ? currentBlog : b));
    } else {
      setBlogs([{ 
        ...currentBlog, 
        id: Date.now().toString(), 
        date: new Date().toISOString().split('T')[0] 
      }, ...blogs]);
    }
    setIsEditing(false);
  };

  const handleCreateNew = () => {
    setCurrentBlog({ id: "", title: "", author: "Admin", date: "", published: true, content: "<p>Bắt đầu viết nội dung tại đây...</p>" });
    setIsEditing(true);
  };

  return (
    <div className="p-8 w-full max-w-6xl mx-auto">
      {isEditing ? (
        <div className="bg-surface border border-outline-variant/20 rounded-xl shadow-sm overflow-hidden flex flex-col min-h-[85vh]">
          <div className="p-4 border-b border-outline-variant/20 flex justify-between items-center bg-[#fbfaf1]/40">
            <h3 className="text-xl font-serif text-primary truncate flex-1 pr-4">
              {currentBlog.id ? "Chỉnh Sửa Bài Viết" : "Tạo Bài Viết Mới"}
            </h3>
            <div className="flex gap-3">
              <button 
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 px-4 py-2 border border-outline-variant/30 rounded text-sm hover:bg-secondary/10 transition-colors"
              >
                <X className="w-4 h-4" /> Hủy
              </button>
              <button 
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2 bg-primary text-on-primary rounded text-sm uppercase tracking-widest hover:bg-primary/90 transition-colors font-medium"
              >
                <Check className="w-4 h-4" /> Lưu Bài Viết
              </button>
            </div>
          </div>
          
          <div className="p-8 flex-1 flex flex-col gap-6 overflow-y-auto bg-background">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-3">
                <label className="block text-xs uppercase tracking-widest text-secondary mb-2 font-label">Tiêu Đề Bài Viết</label>
                <input 
                  type="text" 
                  value={currentBlog.title}
                  onChange={e => setCurrentBlog({...currentBlog, title: e.target.value})}
                  className="w-full text-2xl font-serif px-4 py-3 border-b-2 border-outline-variant/30 bg-transparent focus:border-primary focus:outline-none transition-colors"
                  placeholder="Ví dụ: Lịch sử của Note Hương Hoa Hồng..."
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-secondary mb-2 font-label">Trạng Thái</label>
                <div 
                  onClick={() => setCurrentBlog({...currentBlog, published: !currentBlog.published})}
                  className={`flex items-center justify-between cursor-pointer px-4 py-4 rounded border transition-colors ${currentBlog.published ? 'bg-green-100 text-green-700 border-green-200' : 'bg-surface-variant text-secondary border-outline-variant/30'}`}
                >
                  <span className="text-sm font-medium">{currentBlog.published ? "Đã Xuất Bản" : "Bản Nháp"}</span>
                  {currentBlog.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </div>
              </div>
            </div>
            
            <div className="flex-1 flex flex-col mt-4">
              <label className="block text-xs uppercase tracking-widest text-secondary mb-2 font-label">Nội Dung</label>
              <RichTextEditor 
                value={currentBlog.content} 
                onChange={(content) => setCurrentBlog({...currentBlog, content})} 
              />
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-serif text-primary tracking-tight mb-2">Tạp Chí & Blog</h2>
              <p className="text-secondary text-sm">Quản lý bài viết, câu chuyện thương hiệu và kiến thức nước hoa.</p>
            </div>
            <button 
              onClick={handleCreateNew}
              className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded hover:bg-primary/90 transition-colors text-sm font-label uppercase tracking-widest"
            >
              <Plus className="w-4 h-4" /> Viết bài mới
            </button>
          </div>

          <div className="bg-surface border border-outline-variant/20 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#fbfaf1] text-xs font-label uppercase tracking-widest text-secondary border-b border-outline-variant/20">
                  <tr>
                    <th className="px-6 py-4 font-normal">Tiêu Đề</th>
                    <th className="px-6 py-4 font-normal">Tác Giả</th>
                    <th className="px-6 py-4 font-normal">Ngày Đăng</th>
                    <th className="px-6 py-4 font-normal border-l border-outline-variant/10">Trạng Thái</th>
                    <th className="px-6 py-4 font-normal text-right border-l border-outline-variant/10">Hành Động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {blogs.map(blog => (
                    <tr key={blog.id} className="hover:bg-surface-variant/30 transition-colors">
                      <td className="px-6 py-5 font-medium text-primary font-serif text-base max-w-[300px] truncate">{blog.title}</td>
                      <td className="px-6 py-5">{blog.author}</td>
                      <td className="px-6 py-5 text-secondary">{blog.date}</td>
                      <td className="px-6 py-5 border-l border-outline-variant/10">
                        <button 
                          onClick={() => handleTogglePublish(blog.id)}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest border font-medium transition-colors ${blog.published ? 'bg-green-100/50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}
                        >
                          {blog.published ? <><Eye className="w-3 h-3"/> Public</> : <><EyeOff className="w-3 h-3"/> Draft</>}
                        </button>
                      </td>
                      <td className="px-6 py-5 text-right border-l border-outline-variant/10">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => handleEdit(blog)}
                            className="p-2 text-secondary hover:text-primary bg-surface border border-outline-variant/20 rounded transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDelete(blog.id)}
                            className="p-2 text-secondary hover:text-red-600 bg-surface border border-outline-variant/20 rounded transition-colors"
                            title="Xóa bài viết"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
