import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { StatusBadge } from "./status-badge";

const releases = [
  {
    id: 1,
    track: "Midnight Protocol",
    artist: "Draylean",
    genre: "Electronic",
    streams: 142800,
    revenue: 557.0,
    date: "2025-02-14",
    status: "live",
  },
  {
    id: 2,
    track: "Neon Drift",
    artist: "Draylean",
    genre: "Electronic",
    streams: 98400,
    revenue: 384.0,
    date: "2025-01-08",
    status: "live",
  },
  {
    id: 3,
    track: "Shadow Walk",
    artist: "Drxvmxr",
    genre: "Phonk",
    streams: 67200,
    revenue: 262.0,
    date: "2024-12-20",
    status: "live",
  },
  {
    id: 4,
    track: "Celestial",
    artist: "Draylean",
    genre: "Electronic",
    streams: 54600,
    revenue: 213.0,
    date: "2024-11-30",
    status: "live",
  },
  {
    id: 5,
    track: "Phantom Code",
    artist: "Drxvmxr",
    genre: "Wave Phonk",
    streams: 31400,
    revenue: 122.0,
    date: "2024-11-05",
    status: "live",
  },
  {
    id: 6,
    track: "Aurora Phase",
    artist: "TBA",
    genre: "Electronic",
    streams: 0,
    revenue: 0,
    date: "2025-04-01",
    status: "upcoming",
  },
  {
    id: 7,
    track: "Glitch Garden",
    artist: "Draylean",
    genre: "Chill Funk",
    streams: 0,
    revenue: 0,
    date: "2025-05-10",
    status: "upcoming",
  },
] as const;

function trackInitials(track: string) {
  const normalized = track.replace(/\s+/g, "").slice(0, 2).toUpperCase();
  return normalized || "--";
}

function formatReleaseDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function ReleasesTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>All Releases</CardTitle>
        <p className="text-muted-foreground text-sm">{releases.length} total releases</p>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="w-full">
          <Table className="min-w-[900px]">
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Track</TableHead>
                <TableHead>Artist</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead>Streams</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Release Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {releases.map((release) => (
                <TableRow
                  key={release.id}
                  className="hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  <TableCell>{release.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="bg-muted size-9">
                        <AvatarFallback className="text-muted-foreground text-xs">
                          {trackInitials(release.track)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium">{release.track}</span>
                        <span className="text-muted-foreground text-xs">{release.genre}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{release.artist}</TableCell>
                  <TableCell>{release.genre}</TableCell>
                  <TableCell>{release.streams === 0 ? "—" : release.streams.toLocaleString()}</TableCell>
                  <TableCell>{release.revenue === 0 ? "—" : `$${release.revenue.toFixed(2)}`}</TableCell>
                  <TableCell>{formatReleaseDate(release.date)}</TableCell>
                  <TableCell>
                    <StatusBadge status={release.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
