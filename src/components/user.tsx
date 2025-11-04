import { User } from "lucide-react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useStore } from "@/store/store";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useEffect } from "react";

const UserCard = () => {
  const { address, fullName, userName, setAddress, fetchUser } = useStore();

  useEffect(() => {
    async function fetchUserData() {
      await fetchUser();
    }

    fetchUserData();
  }, [fetchUser]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary" size={"icon"}>
          <User />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="overflow-y-scroll space-y-2 w-96">
        <div className="flex gap-2 items-center">
          <p>{fullName}</p>
          <p className="text-sm">{userName}</p>
        </div>
        <Label htmlFor="address">Your Address:</Label>
        <Input
          id="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </PopoverContent>
    </Popover>
  );
};

export default UserCard;
