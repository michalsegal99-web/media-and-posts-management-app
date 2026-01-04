import { useState, useEffect } from "react";
import { getCommentsByPost, addComment, deleteComment, updateComment } from "../api/posts";

export function useComments(postId, userId) {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // --- State לחיפוש ומיון ---
    const [search, setSearch] = useState("");
    // ברירת מחדל לחיפוש לפי גוף ההודעה
    const [searchCriterion, setSearchCriterion] = useState('body'); 
    const [selectCriterion, setSelectCriterion] = useState('id');

    // מזהה ייחודי למשתמש הנוכחי
    const myEmail = `user${userId}@test.com`;

    // 1. טעינת נתונים
    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                const data = await getCommentsByPost(postId);
                setComments(data);
            } catch (err) {
                console.error("Error loading comments:", err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [postId]);

    // 2. הוספה
    const add = async (body) => {
        const newComment = {
            postId,
            name: `User ${userId}`,
            email: myEmail,
            body
        };
        try {
            const created = await addComment(newComment);
            setComments(prev => [...prev, created]);
        } catch (err) { alert("Error adding comment"); }
    };

    // 3. מחיקה (עם בדיקת בעלות בצד לקוח ליתר ביטחון)
    const remove = async (id, ownerEmail) => {
        if (ownerEmail !== myEmail) {
            alert("Unauthorized: You can only delete your own comments.");
            return;
        }
        if (!window.confirm("Delete comment?")) return;

        try {
            await deleteComment(id);
            setComments(prev => prev.filter(c => c.id !== id));
        } catch (err) { alert("Error deleting comment"); }
    };

    // 4. עדכון
    const update = async (id, newBody) => {
        try {
            const oldComment = comments.find(c => c.id === id);
            const updatedComment = { ...oldComment, body: newBody };
            
            await updateComment(id, updatedComment);
            setComments(prev => prev.map(c => c.id === id ? updatedComment : c));
        } catch (err) { alert("Error updating comment"); }
    };

    // 5. לוגיקת סינון ומיון (מותאמת לשדות של תגובות)
    const processedComments = [...comments]
        .filter(comment => {
            if (!search) return true;
            const val = search.toLowerCase();
            
            if (searchCriterion === 'body' || searchCriterion === 'title') { 
                // הערה: הוספתי 'title' כדי שזה יעבוד עם כפתור החיפוש הקיים שלך, למרות שבתגובות אין title
                return comment.body.toLowerCase().includes(val);
            }
            if (searchCriterion === 'email') {
                return comment.email.toLowerCase().includes(val);
            }
            if (searchCriterion === 'id') {
                return comment.id.toString().includes(val);
            }
            return true;
        })
        .sort((a, b) => {
            if (selectCriterion === 'id') return a.id - b.id;
            if (selectCriterion === 'email') return a.email.localeCompare(b.email); 
            return 0;
        });

    return {
        comments: processedComments,
        loading,
        myEmail, // מייצאים את האימייל כדי שהקומפוננטות ידעו מי אני
        actions: { add, remove, update },
        filterState: {
            search, setSearch,
            searchCriterion, setSearchCriterion,
            selectCriterion, setSelectCriterion
        }
    };
}