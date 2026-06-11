import { toast } from 'sonner';

export const handleError = async (errorTarget: Response | Error) => {
  let errorMessage = 'Something went wrong';
  
  const toastOptions = {
    position: "top-center",
    style: {
      background: "#FEF2F2",
      color: "#991B1B",
      border: "1px solid #FEE2E2",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "500",
    },
  } as const; 

  if (errorTarget instanceof Error) {
    errorMessage = `Network error: ${errorTarget.message}`;
  } 
  else if (errorTarget && typeof errorTarget.json === 'function') {
    const errorPayload = await errorTarget.json().catch(() => ({}));
    errorMessage = `Backend error: ${errorPayload.error || errorTarget.status}`;
  }

  toast.error(errorMessage, toastOptions);
};
