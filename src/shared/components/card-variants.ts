import { cva } from "class-variance-authority";

export const cardVariants = cva(
  "group relative flex h-full w-full flex-col overflow-hidden transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "border-border bg-card hover:border-border-strong hover:bg-muted/30 border shadow-xs hover:-translate-y-0.5 hover:shadow-md",
        outline:
          "border-border bg-transparent hover:border-primary/50 hover:bg-primary/5 border shadow-none",
        glass:
          "border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 border shadow-xs hover:shadow-lg hover:-translate-y-0.5",
        gradient:
          "border-border bg-gradient-to-b from-card/90 to-muted/40 hover:from-card hover:to-muted/70 border shadow-xs hover:-translate-y-0.5 hover:shadow-md",
        minimal:
          "border-transparent bg-transparent hover:bg-muted/40 border-b border-border/20 rounded-none shadow-none",
      },
      size: {
        sm: "p-4 gap-2 rounded-xl text-xs",
        md: "p-6 gap-4 rounded-xl text-sm",
        lg: "p-8 gap-6 rounded-2xl text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);
