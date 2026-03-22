"use client";

import { useState } from "react";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ReleaseFilters() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("all");
  const [status, setStatus] = useState("all");

  return (
    <div className="flex items-center gap-3">
      <Input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search tracks or artists..."
        className="w-64"
      />

      <Select value={genre} onValueChange={setGenre}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="All Genres" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Genres</SelectItem>
          <SelectItem value="electronic">Electronic</SelectItem>
          <SelectItem value="phonk">Phonk</SelectItem>
          <SelectItem value="wave-phonk">Wave Phonk</SelectItem>
          <SelectItem value="chill-funk">Chill Funk</SelectItem>
        </SelectContent>
      </Select>

      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="live">Live</SelectItem>
          <SelectItem value="upcoming">Upcoming</SelectItem>
        </SelectContent>
      </Select>

      <Button variant="outline" className="ml-auto">
        <Download className="mr-2 size-4" />
        Export CSV
      </Button>
    </div>
  );
}
