"use client";

import RTE from "@/components/RTE";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/Auth";
import { cn } from "@/lib/utils";
import slugify from "@/utils/slugify";
import { IconX, IconChevronDown } from "@tabler/icons-react";
import { Models, ID } from "appwrite";
import { useRouter } from "next/navigation";
import React from "react";
import { databases, storage } from "@/models/client/config";
import {
  db,
  questionAttachmentBucket,
  questionCollection,
} from "@/models/name";
import { QuestionDocument } from "@/models";
import { getPlacementDetails } from "@/utils/mockPlacement";

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col space-y-2 overflow-hidden rounded-xl border border-white/20 bg-slate-950 p-4",
        className,
      )}
    >
      {children}
    </div>
  );
};

const QuestionForm = ({ question }: { question?: QuestionDocument }) => {
  const { user } = useAuthStore();
  const [tag, setTag] = React.useState("");
  const router = useRouter();

  // Helper to initialize category when editing
  const getInitialCategory = () => {
    if (!question) return "General Question";
    const adviceTag = question.tags.find((t) => t === "category:advice");
    if (adviceTag) return "Advice / Prep Question";

    const roundTag = question.tags.find((t) => t.startsWith("roundType:"));
    if (roundTag) {
      const val = roundTag.substring("roundType:".length);
      if (val === "OA") return "OA Experience";
      if (val === "Interview") return "Interview Experience";
      if (val === "HR") return "HR Round Experience";
      if (val === "Resume Review") return "Resume Review";
    }
    return "General Question";
  };

  const [category, setCategory] = React.useState(getInitialCategory());

  // Extract custom placement inputs when editing
  const initialDetails = React.useMemo(() => {
    if (!question)
      return {
        company: "",
        role: "",
        placementCycle: "",
        roundType: "General",
      };
    return getPlacementDetails(question.$id, question.tags);
  }, [question]);

  const [formData, setFormData] = React.useState({
    title: String(question?.title || ""),
    content: String(question?.content || ""),
    authorId: user?.$id || question?.authorId || "",
    // Filter out prefix tags from standard tags array so they don't clutter tag editor
    tags: new Set(
      (question?.tags || []).filter(
        (t) =>
          !t.startsWith("company:") &&
          !t.startsWith("role:") &&
          !t.startsWith("roundType:") &&
          !t.startsWith("cycle:") &&
          t !== "category:advice",
      ),
    ),
    attachment: null as File | null,
    company: (initialDetails.company || "") as string,
    role: (initialDetails.role || "") as string,
    placementCycle: (initialDetails.placementCycle || "") as string,
    roundType: ((initialDetails as any).roundType || "General") as string,
  });

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (user?.$id) {
      setFormData((prev) => ({ ...prev, authorId: user.$id }));
    }
  }, [user]);

  // Helper to compile tags based on category type
  const getCompiledTags = () => {
    const isExperience = category !== "General Question";
    if (isExperience) {
      // Map category back to roundType enum value
      let roundVal = "General";
      if (category === "OA Experience") roundVal = "OA";
      else if (category === "Interview Experience") roundVal = "Interview";
      else if (category === "HR Round Experience") roundVal = "HR";
      else if (category === "Resume Review") roundVal = "Resume Review";

      return [
        `company:${formData.company.trim()}`,
        `role:${formData.role.trim()}`,
        `roundType:${roundVal}`,
        `cycle:${formData.placementCycle.trim()}`,
      ];
    }
    return Array.from(formData.tags);
  };

  const create = async () => {
    let attachmentId = "";
    if (formData.attachment) {
      const storageResponse = await storage.createFile(
        questionAttachmentBucket,
        ID.unique(),
        formData.attachment,
      );
      attachmentId = storageResponse.$id;
    }

    const response = await databases.createDocument(
      db,
      questionCollection,
      ID.unique(),
      {
        title: formData.title,
        content: formData.content,
        authorId: formData.authorId,
        tags: getCompiledTags(),
        attachmentId: attachmentId,
      },
    );

    return response;
  };

  const update = async () => {
    if (!question) throw new Error("Please provide a question");

    const attachmentId = await (async () => {
      if (!formData.attachment) return (question?.attachmentId as string) || "";

      if (question.attachmentId) {
        try {
          await storage.deleteFile(
            questionAttachmentBucket,
            question.attachmentId,
          );
        } catch (error) {
          console.error("Failed to delete file:", error);
        }
      }

      const file = await storage.createFile(
        questionAttachmentBucket,
        ID.unique(),
        formData.attachment,
      );

      return file.$id;
    })();

    const response = await databases.updateDocument(
      db,
      questionCollection,
      question.$id,
      {
        title: formData.title,
        content: formData.content,
        authorId: formData.authorId,
        tags: getCompiledTags(),
        attachmentId: attachmentId,
      },
    );

    return response;
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check base requirements
    if (!formData.title || !formData.content || !formData.authorId) {
      setError(() => "Please fill out all fields");
      return;
    }

    // Validate experience-specific inputs
    if (category !== "General Question") {
      if (
        !formData.company.trim() ||
        !formData.role.trim() ||
        !formData.placementCycle.trim()
      ) {
        setError(
          () =>
            "Please specify Company, Role, and Placement Cycle for experience posts",
        );
        return;
      }
    }

    setLoading(() => true);
    setError(() => "");

    try {
      const response = question ? await update() : await create();
      router.push(`/questions/${response.$id}/${slugify(formData.title)}`);
    } catch (error: any) {
      setError(() => error.message);
    }

    setLoading(() => false);
  };

  return (
    <form className="space-y-4" onSubmit={submit}>
      {error && (
        <LabelInputContainer>
          <div className="text-center">
            <span className="text-red-500">{error}</span>
          </div>
        </LabelInputContainer>
      )}

      {/* Category Selector */}
      <LabelInputContainer>
        <Label htmlFor="category">
          Post Category
          <br />
          <small>Select the type of discussion post you want to create.</small>
        </Label>
        <div className="relative">
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-lg border border-white/20 bg-slate-950 py-2.5 pl-3 pr-8 text-sm text-neutral-300 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-colors"
          >
            <option value="General Question">General Question</option>
            <option value="OA Experience">OA Experience</option>
            <option value="Interview Experience">Interview Experience</option>
            <option value="HR Round Experience">HR Round Experience</option>
            <option value="Resume Review">Resume Review</option>
          </select>
          <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <IconChevronDown className="h-4 w-4 text-neutral-500" />
          </span>
        </div>
      </LabelInputContainer>

      {/* Title */}
      <LabelInputContainer>
        <Label htmlFor="title">
          Title Address
          <br />
          <small>
            Be specific and imagine you&apos;re asking a question or sharing an
            experience.
          </small>
        </Label>
        <Input
          id="title"
          name="title"
          placeholder="e.g. Google | SDE Intern OA Experience - 2026"
          type="text"
          value={formData.title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
        />
      </LabelInputContainer>

      {/* Content details */}
      <LabelInputContainer>
        <Label htmlFor="content">
          Details & Description
          <br />
          <small>
            Expand on your post details. Provide formatting and details. Minimum
            20 characters.
          </small>
        </Label>
        <RTE
          value={formData.content}
          onChange={(value) =>
            setFormData((prev) => ({ ...prev, content: value || "" }))
          }
        />
      </LabelInputContainer>

      {/* Image attachment */}
      <LabelInputContainer>
        <Label htmlFor="image">
          Image attachment (Optional)
          <br />
          <small>Add an image attachment if helpful.</small>
        </Label>
        <Input
          id="image"
          name="image"
          accept="image/*"
          type="file"
          onChange={(e) => {
            const files = e.target.files;
            if (!files || files.length === 0) return;
            setFormData((prev) => ({
              ...prev,
              attachment: files[0],
            }));
          }}
        />
      </LabelInputContainer>

      {/* Conditional Fields based on Category */}
      {category === "General Question" ? (
        /* Hashtags editor for General Questions */
        <LabelInputContainer>
          <Label htmlFor="tag">
            Hashtags
            <br />
            <small>Add tags to describe what your question is about.</small>
          </Label>
          <div className="flex w-full gap-4">
            <div className="w-full">
              <Input
                id="tag"
                name="tag"
                placeholder="e.g. (javascript react arrays)"
                type="text"
                value={tag}
                onChange={(e) => setTag(() => e.target.value)}
              />
            </div>
            <button
              className="relative shrink-0 rounded-full border border-slate-600 bg-slate-700 px-8 py-2 text-sm text-white transition duration-200 hover:shadow-2xl hover:shadow-white/10 cursor-pointer"
              type="button"
              onClick={() => {
                if (tag.length === 0) return;
                setFormData((prev) => ({
                  ...prev,
                  tags: new Set([...Array.from(prev.tags), tag]),
                }));
                setTag(() => "");
              }}
            >
              <div className="absolute inset-x-0 -top-px mx-auto h-px w-1/2 bg-linear-to-r from-transparent via-teal-500 to-transparent shadow-2xl" />
              <span className="relative z-20">Add</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from(formData.tags).map((t, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="group relative inline-block rounded-full bg-slate-800 p-px text-xs font-semibold leading-6 text-white no-underline shadow-2xl shadow-zinc-900">
                  <span className="absolute inset-0 overflow-hidden rounded-full">
                    <span className="absolute inset-0 rounded-full bg-[radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </span>
                  <div className="relative z-10 flex items-center space-x-2 rounded-full bg-zinc-950 px-4 py-0.5 ring-1 ring-white/10">
                    <span>{t}</span>
                    <button
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          tags: new Set(
                            Array.from(prev.tags).filter((x) => x !== t),
                          ),
                        }));
                      }}
                      type="button"
                      className="cursor-pointer"
                    >
                      <IconX size={12} />
                    </button>
                  </div>
                  <span className="absolute bottom-0 left-4.5 h-px w-[calc(100%-2.25rem)] bg-linear-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" />
                </div>
              </div>
            ))}
          </div>
        </LabelInputContainer>
      ) : (
        /* Structured Fields for Experience posts */
        <>
          <LabelInputContainer>
            <Label htmlFor="company">
              Company
              <br />
              <small>The company you interviewed with or have an OA for.</small>
            </Label>
            <Input
              id="company"
              name="company"
              placeholder="e.g. Google, Amazon, Microsoft"
              type="text"
              value={formData.company}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, company: e.target.value }))
              }
            />
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="role">
              Role / Designation
              <br />
              <small>
                The specific position (e.g., SDE Intern, SWE, Analyst).
              </small>
            </Label>
            <Input
              id="role"
              name="role"
              placeholder="e.g. SDE Intern, Software Engineer"
              type="text"
              value={formData.role}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, role: e.target.value }))
              }
            />
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="placementCycle">
              Placement Cycle
              <br />
              <small>The year/cycle of recruitment (e.g., FY26, 2026).</small>
            </Label>
            <Input
              id="placementCycle"
              name="placementCycle"
              placeholder="e.g. FY26, 2026"
              type="text"
              value={formData.placementCycle}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  placementCycle: e.target.value,
                }))
              }
            />
          </LabelInputContainer>
        </>
      )}

      {/* Action button */}
      <button
        className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 cursor-pointer"
        type="submit"
        disabled={loading}
      >
        {question ? "Update" : "Publish"}
      </button>
    </form>
  );
};

export default QuestionForm;
