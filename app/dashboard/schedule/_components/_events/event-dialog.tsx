"use client";

import { Clock, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ADMIN, PARTICIPANT } from "@/constants";
import type {
  UseConfirmDeleteDialogReturn,
  UseItemDialogReturn,
} from "@/hooks";
import { getEventTimeRange } from "@/lib";
import { User } from "@/types";

import { UseEventFormDialogReturn } from "../../_hooks";
import type { Event } from "../../types";

type EventDialogProps = {
  userRole?: User["role"];
  handleOpenConfirmDeleteDialog?: UseConfirmDeleteDialogReturn<Event>["handleOpenConfirmDeleteDialog"];
  handleOpenEventFormDialog?: UseEventFormDialogReturn["handleOpenEventFormDialog"];
} & Pick<
  UseItemDialogReturn<Event>,
  "isOpen" | "setIsOpen" | "selectedItem" | "isDeleting" | "handleDeleteItem"
>;

const EventDialog = ({
  userRole = PARTICIPANT,
  isOpen,
  setIsOpen,
  selectedItem,
  isDeleting,
  handleOpenConfirmDeleteDialog,
  handleOpenEventFormDialog,
}: EventDialogProps) => {
  if (!selectedItem) return null;

  const { category, title, body, location, start_time, end_time } =
    selectedItem;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[600px] lg:max-w-[800px] min-w-0">
        <DialogHeader>
          <DialogTitle asChild>
            <div className="flex justify-center sm:justify-start items-center gap-4 break-all">
              {title}
            </div>
          </DialogTitle>
          <DialogDescription asChild>
            <div className="flex flex-col gap-4 [&_strong]:text-foreground [&_strong]:font-semibold">
              <div className="flex justify-center sm:justify-start items-center gap-3">
                <Badge variant="secondary">{category}</Badge>
                <span className="flex items-center gap-1 text-xs font-medium text-nowrap">
                  <Clock className="size-3" />
                  {getEventTimeRange(start_time, end_time)}
                </span>
                <span className="flex items-center gap-1 text-xs font-medium text-nowrap">
                  <MapPin className="size-3" />
                  {location}
                </span>
              </div>
              <p className="text-center sm:text-left break-all whitespace-pre-wrap">
                {body}
              </p>
            </div>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          {userRole === ADMIN && (
            <>
              {handleOpenConfirmDeleteDialog && (
                <Button
                  variant="destructive"
                  onClick={() => {
                    setIsOpen(false);
                    handleOpenConfirmDeleteDialog([selectedItem.id]);
                  }}
                >
                  Delete event
                </Button>
              )}
              {handleOpenEventFormDialog && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsOpen(false);
                    handleOpenEventFormDialog(selectedItem);
                  }}
                  disabled={isDeleting}
                >
                  Edit event
                </Button>
              )}
            </>
          )}
          <DialogClose asChild>
            <Button variant="outline">Go back</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EventDialog;
