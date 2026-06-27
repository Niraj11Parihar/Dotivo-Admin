"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2 } from "lucide-react";

export default function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newQuote, setNewQuote] = useState({ text: "", author: "", category: "mindset" });

  const fetchQuotes = async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch("https://dotivo-be.onrender.com/admin/quotes", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setQuotes(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleAddQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch("https://dotivo-be.onrender.com/admin/quotes", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(newQuote)
      });
      if (res.ok) {
        setNewQuote({ text: "", author: "", category: "mindset" });
        fetchQuotes();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this quote?")) return;
    try {
      const token = localStorage.getItem("admin_token");
      const res = await fetch(`https://dotivo-be.onrender.com/admin/quotes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) fetchQuotes();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Quotes Management</h1>

      <form onSubmit={handleAddQuote} className="mb-8 p-4 border rounded-lg bg-white shadow-sm flex gap-4 items-end">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium">Quote Text</label>
          <Input required value={newQuote.text} onChange={e => setNewQuote({...newQuote, text: e.target.value})} placeholder="Quote..." />
        </div>
        <div className="w-1/4 space-y-2">
          <label className="text-sm font-medium">Author</label>
          <Input value={newQuote.author} onChange={e => setNewQuote({...newQuote, author: e.target.value})} placeholder="Author" />
        </div>
        <div className="w-1/4 space-y-2">
          <label className="text-sm font-medium">Category</label>
          <Input required value={newQuote.category} onChange={e => setNewQuote({...newQuote, category: e.target.value})} placeholder="mindset" />
        </div>
        <Button type="submit">Add</Button>
      </form>

      <div className="border rounded-lg bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Quote</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={4} className="text-center py-4">Loading...</TableCell></TableRow>
            ) : quotes.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center py-4">No quotes found.</TableCell></TableRow>
            ) : (
              quotes.map((q: any) => (
                <TableRow key={q._id}>
                  <TableCell className="font-medium">"{q.text}"</TableCell>
                  <TableCell>{q.author}</TableCell>
                  <TableCell>{q.category}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-red-500" onClick={() => handleDelete(q._id)}>
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
