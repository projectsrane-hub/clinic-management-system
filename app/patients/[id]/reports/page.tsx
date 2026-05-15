"use client";

import { useEffect, useState } from "react";

import {
  useParams,
} from "next/navigation";

import { supabase } from "@/lib/supabase/client";

import { Report } from "@/types/report";

export default function ReportsPage() {
  const params = useParams();

  const [reports, setReports] =
    useState<Report[]>([]);

  const [title, setTitle] =
    useState("");

  const [file, setFile] =
    useState<File | null>(null);

  const [uploading, setUploading] =
    useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  async function fetchReports() {
    const { data } = await supabase
      .from("reports")
      .select("*")
      .eq("patient_id", params.id)
      .order("created_at", {
        ascending: false,
      });

    setReports(data || []);
  }

  async function handleUpload(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!file) {
      alert("Please select file");
      return;
    }

    setUploading(true);

    const fileName = `${Date.now()}-${
      file.name
    }`;

    // UPLOAD FILE
    const { error: uploadError } =
      await supabase.storage
        .from("reports")
        .upload(fileName, file);

    if (uploadError) {
      alert(uploadError.message);
      setUploading(false);
      return;
    }

    // GET PUBLIC URL
    const { data } = supabase.storage
      .from("reports")
      .getPublicUrl(fileName);

    // SAVE DB RECORD
    const { error: dbError } =
      await supabase
        .from("reports")
        .insert({
          patient_id: params.id,
          title,
          file_url:
            data.publicUrl,
        });

    if (dbError) {
      alert(dbError.message);
      setUploading(false);
      return;
    }

    alert("Report uploaded");

    setTitle("");
    setFile(null);

    fetchReports();

    setUploading(false);
  }

  return (
    <div className="space-y-8">
      {/* UPLOAD FORM */}
      <div className="bg-white border rounded-2xl p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Patient Reports
        </h1>

        <p className="text-gray-500 mb-8">
          Upload medical reports and files
        </p>

        <form
          onSubmit={handleUpload}
          className="space-y-5"
        >
          <input
            type="text"
            placeholder="Report Title"
            className="w-full border rounded-xl px-4 py-3"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            required
          />

          <input
            type="file"
            className="w-full border rounded-xl px-4 py-3"
            onChange={(e) =>
              setFile(
                e.target.files?.[0] || null
              )
            }
            required
          />

          <button
            type="submit"
            disabled={uploading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl disabled:opacity-50"
          >
            {uploading
              ? "Uploading..."
              : "Upload Report"}
          </button>
        </form>
      </div>

      {/* REPORT LIST */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Uploaded Reports
        </h2>

        {reports.length === 0 ? (
          <div className="bg-white border rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              No reports uploaded yet
            </p>
          </div>
        ) : (
          reports.map((report) => (
            <div
              key={report.id}
              className="bg-white border rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {report.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {new Date(
                    report.created_at
                  ).toLocaleDateString()}
                </p>
              </div>

              <a
                href={report.file_url}
                target="_blank"
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-center"
              >
                View Report
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  );
}