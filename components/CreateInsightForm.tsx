import { Card, CardContent } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Image, Link, Smile } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";

export function CreateInsightForm() {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const handlePost = () => {
    // In a real app, this would post to the backend
    console.log("Posting insight:", { content, category });
    setContent("");
    setCategory("");
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-gradient-to-br from-orange-500 to-green-600 text-white">
              AS
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="Share an insight, tip, or experience..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[80px] mb-3 resize-none"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="career-advice">Career Advice</SelectItem>
                    <SelectItem value="interview-tips">Interview Tips</SelectItem>
                    <SelectItem value="learning">Learning</SelectItem>
                    <SelectItem value="networking">Networking</SelectItem>
                    <SelectItem value="project-showcase">Project Showcase</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="icon" className="text-gray-500">
                  <Image className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-500">
                  <Link className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-500">
                  <Smile className="w-4 h-4" />
                </Button>
              </div>
              <Button
                onClick={handlePost}
                disabled={!content || !category}
                className="bg-orange-600 hover:bg-orange-700"
              >
                Post
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
