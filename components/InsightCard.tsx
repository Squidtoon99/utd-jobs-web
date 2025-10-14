import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";

interface InsightCardProps {
  author: string;
  role: string;
  timestamp: string;
  content: string;
  likes: number;
  comments: number;
  category: string;
}

export function InsightCard({ author, role, timestamp, content, likes, comments, category }: InsightCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-gradient-to-br from-orange-500 to-green-600 text-white">
              {author.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <p>{author}</p>
                <p className="text-sm text-gray-600">{role}</p>
              </div>
              <span className="text-sm text-gray-500">{timestamp}</span>
            </div>
          </div>
        </div>
        
        <div className="mb-3">
          <span className="inline-block px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs mb-2">
            {category}
          </span>
          <p className="text-gray-700">{content}</p>
        </div>
        
        <div className="flex items-center gap-6 pt-3 border-t">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-orange-600">
            <Heart className="w-4 h-4 mr-1" />
            {likes}
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-orange-600">
            <MessageCircle className="w-4 h-4 mr-1" />
            {comments}
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-orange-600">
            <Share2 className="w-4 h-4 mr-1" />
            Share
          </Button>
          <Button variant="ghost" size="sm" className="ml-auto text-gray-600">
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
