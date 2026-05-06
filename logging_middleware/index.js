"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AUTH_TOKEN = exports.LOG_API_URL = void 0;
exports.Log = Log;
exports.LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";
exports.AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnb3Bpa2Euci4yMDIzLmNzYnNAcml0Y2hlbm5haS5lZHUuaW4iLCJleHAiOjE3NzgwNDg0MDAsImlhdCI6MTc3ODA0NzUwMCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImMwOTkyNzQzLTdmMjYtNDM1Yy05MzlkLTUwMDgxY2IxYmIyYyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImdvcGlrYSByYW1hZGFzcyIsInN1YiI6IjM4MmJmZGQ5LTk4ZDItNDg2My1hNmJjLTAwZTA1OTE0ZTNhMCJ9LCJlbWFpbCI6ImdvcGlrYS5yLjIwMjMuY3Nic0ByaXRjaGVubmFpLmVkdS5pbiIsIm5hbWUiOiJnb3Bpa2EgcmFtYWRhc3MiLCJyb2xsTm8iOiIyMTE3MjMwMDgwMDMxIiwiYWNjZXNzQ29kZSI6IkJUQ0RxVCIsImNsaWVudElEIjoiMzgyYmZkZDktOThkMi00ODYzLWE2YmMtMDBlMDU5MTRlM2EwIiwiY2xpZW50U2VjcmV0IjoiVkJ5QUJ2UkFyakhYQnlBUCJ9.9LIY_DYPW9lhAsmejdP86_7mEsjzIQRfB62Osmh6EJ8";
async function Log(stack, level, pkg, message) {
    try {
        const response = await fetch(exports.LOG_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${exports.AUTH_TOKEN}`
            },
            body: JSON.stringify({
                stack,
                level,
                package: pkg,
                message
            })
        });
        const result = await response.json();
        return result;
    }
    catch (error) {
        return { error: "Failed to send log" };
    }
}
