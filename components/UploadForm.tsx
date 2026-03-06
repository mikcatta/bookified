"use client";

import React, { useState, useEffect, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Upload, ImageIcon, X } from "lucide-react";

import {
  voiceOptions,
  voiceCategories,
  DEFAULT_VOICE,
} from "@/components/ui/constants";
import { UploadSchema } from "@/lib/zod";
import { BookUploadFormValues } from "@/types";
import LoadingOverlay from "@/components/LoadingOverlay";

const UploadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { userId } = useAuth();
  const router = useRouter();

  const pdfInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BookUploadFormValues>({
    resolver: zodResolver(UploadSchema),
    defaultValues: {
      title: "",
      author: "",
      persona: voiceOptions[DEFAULT_VOICE as keyof typeof voiceOptions].id,
      pdfFile: undefined,
      coverImage: undefined,
    },
  });

  const pdfFile = watch("pdfFile") as File | undefined;
  const coverImage = watch("coverImage") as File | undefined;

  const onSubmit = async (data: BookUploadFormValues) => {
    setIsSubmitting(true);
    try {
      // TODO: upload logic
      console.log(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isMounted) return null;

  return (
    <>
      {isSubmitting && <LoadingOverlay />}

      <form onSubmit={handleSubmit(onSubmit)} className="new-book-wrapper">
        <div className="space-y-8">
          {/* PDF Upload */}
          <div>
            <label className="form-label">PDF File</label>
            <Controller
              name="pdfFile"
              control={control}
              render={({ field }) => (
                <>
                  <input
                    ref={pdfInputRef}
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) field.onChange(file);
                    }}
                  />
                  <div
                    className={`upload-dropzone border-2 border-dashed border-(--border-medium) ${
                      pdfFile ? "upload-dropzone-uploaded" : ""
                    }`}
                    onClick={() => pdfInputRef.current?.click()}
                  >
                    {pdfFile ? (
                      <div className="flex items-center gap-3 px-6">
                        <Upload className="upload-dropzone-icon shrink-0" />
                        <span className="upload-dropzone-text truncate flex-1">
                          {pdfFile.name}
                        </span>
                        <button
                          type="button"
                          className="upload-dropzone-remove shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            field.onChange(undefined);
                            if (pdfInputRef.current)
                              pdfInputRef.current.value = "";
                          }}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="file-upload-shadow">
                        <Upload className="upload-dropzone-icon" />
                        <span className="upload-dropzone-text">
                          Click to upload PDF
                        </span>
                        <span className="upload-dropzone-hint">
                          PDF file (max 50MB)
                        </span>
                      </div>
                    )}
                  </div>
                  {errors.pdfFile && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.pdfFile.message as string}
                    </p>
                  )}
                </>
              )}
            />
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="form-label">Cover Image</label>
            <Controller
              name="coverImage"
              control={control}
              render={({ field }) => (
                <>
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) field.onChange(file);
                    }}
                  />
                  <div
                    className={`upload-dropzone border-2 border-dashed border-(--border-medium) ${
                      coverImage ? "upload-dropzone-uploaded" : ""
                    }`}
                    onClick={() => coverInputRef.current?.click()}
                  >
                    {coverImage ? (
                      <div className="flex items-center gap-3 px-6">
                        <ImageIcon className="upload-dropzone-icon shrink-0" />
                        <span className="upload-dropzone-text truncate flex-1">
                          {coverImage.name}
                        </span>
                        <button
                          type="button"
                          className="upload-dropzone-remove shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            field.onChange(undefined);
                            if (coverInputRef.current)
                              coverInputRef.current.value = "";
                          }}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="file-upload-shadow">
                        <ImageIcon className="upload-dropzone-icon" />
                        <span className="upload-dropzone-text">
                          Click to upload cover image
                        </span>
                        <span className="upload-dropzone-hint">
                          Leave empty to auto-generate from PDF
                        </span>
                      </div>
                    )}
                  </div>
                  {errors.coverImage && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.coverImage.message as string}
                    </p>
                  )}
                </>
              )}
            />
          </div>

          {/* Title */}
          <div>
            <label className="form-label">Title</label>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <>
                  <input
                    {...field}
                    className="form-input"
                    placeholder="ex: Rich Dad Poor Dad"
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.title.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>

          {/* Author */}
          <div>
            <label className="form-label">Author Name</label>
            <Controller
              name="author"
              control={control}
              render={({ field }) => (
                <>
                  <input
                    {...field}
                    className="form-input"
                    placeholder="ex: Robert Kiyosaki"
                  />
                  {errors.author && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.author.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>

          {/* Voice Selector */}
          <div>
            <label className="form-label">Choose Assistant Voice</label>
            <Controller
              name="persona"
              control={control}
              render={({ field }) => (
                <div className="space-y-4">
                  {/* Male Voices */}
                  <div>
                    <p className="text-sm font-medium text-(--text-secondary) mb-3">
                      Male Voices
                    </p>
                    <div className="voice-selector-options flex-wrap">
                      {voiceCategories.male.map((key) => {
                        const voice =
                          voiceOptions[key as keyof typeof voiceOptions];
                        const isSelected = field.value === voice.id;
                        return (
                          <label
                            key={key}
                            className={`voice-selector-option ${
                              isSelected
                                ? "voice-selector-option-selected"
                                : "voice-selector-option-default"
                            }`}
                          >
                            <input
                              type="radio"
                              name="persona"
                              value={voice.id}
                              checked={isSelected}
                              onChange={() => field.onChange(voice.id)}
                              className="hidden"
                            />
                            <div>
                              <p className="font-semibold text-(--text-primary)">
                                {voice.name}
                              </p>
                              <p className="text-xs text-(--text-secondary) mt-0.5">
                                {voice.description}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Female Voices */}
                  <div>
                    <p className="text-sm font-medium text-(--text-secondary) mb-3">
                      Female Voices
                    </p>
                    <div className="voice-selector-options flex-wrap">
                      {voiceCategories.female.map((key) => {
                        const voice =
                          voiceOptions[key as keyof typeof voiceOptions];
                        const isSelected = field.value === voice.id;
                        return (
                          <label
                            key={key}
                            className={`voice-selector-option ${
                              isSelected
                                ? "voice-selector-option-selected"
                                : "voice-selector-option-default"
                            }`}
                          >
                            <input
                              type="radio"
                              name="persona"
                              value={voice.id}
                              checked={isSelected}
                              onChange={() => field.onChange(voice.id)}
                              className="hidden"
                            />
                            <div>
                              <p className="font-semibold text-(--text-primary)">
                                {voice.name}
                              </p>
                              <p className="text-xs text-(--text-secondary) mt-0.5">
                                {voice.description}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {errors.persona && (
                    <p className="text-red-500 text-sm">
                      {errors.persona.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          {/* Submit */}
          <button type="submit" className="form-btn" disabled={isSubmitting}>
            Begin Synthesis
          </button>
        </div>
      </form>
    </>
  );
};

export default UploadForm;
